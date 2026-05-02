import type { Activity, Habit, Tag } from '@/types';
import { formatDurationHuman } from '@/utils/format';
import { toDateKey } from '@/utils/date';

const GEMINI_MODEL = 'gemini-3-flash-preview';
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

export class GeminiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'GeminiError';
  }
}

interface GenerationOptions {
  temperature?: number;
  maxOutputTokens?: number;
}

/**
 * Resolve a chave a partir da UI (LocalStorage) com fallback para VITE_GEMINI_API_KEY.
 * Retorna null quando nenhuma chave está disponível.
 */
export function resolveApiKey(uiKey: string | null): string | null {
  if (uiKey && uiKey.trim()) return uiKey.trim();
  const envKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  return envKey && envKey.trim() ? envKey.trim() : null;
}

async function callGemini(
  apiKey: string,
  prompt: string,
  opts: GenerationOptions = {},
): Promise<string> {
  const url = `${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: opts.temperature ?? 0.7,
      maxOutputTokens: opts.maxOutputTokens ?? 800,
    },
  };

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (err) {
    throw new GeminiError(
      `Falha de rede ao contactar o Gemini: ${(err as Error).message}`,
    );
  }

  if (!response.ok) {
    let detail = '';
    try {
      const err = (await response.json()) as { error?: { message?: string } };
      detail = err.error?.message ?? '';
    } catch {
      detail = await response.text().catch(() => '');
    }
    throw new GeminiError(
      `Gemini retornou ${response.status}: ${detail || 'erro desconhecido'}`,
      response.status,
    );
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new GeminiError('Resposta do Gemini sem conteúdo de texto.');
  }
  return text.trim();
}

// ────────────────────────────────────────────────────────────────────────────
// Prompts de domínio
// ────────────────────────────────────────────────────────────────────────────

interface ActivitySummaryItem {
  description: string;
  tag: string | null;
  date: string;
  duration: string;
}

function summarizeActivities(
  activities: Activity[],
  tags: Tag[],
): ActivitySummaryItem[] {
  const tagById = new Map(tags.map((t) => [t.id, t.name]));
  return activities.map((a) => ({
    description: a.description,
    tag: a.tagId ? tagById.get(a.tagId) ?? null : null,
    date: toDateKey(a.startedAt),
    duration: formatDurationHuman(a.durationSeconds),
  }));
}

function totalsByTag(activities: Activity[], tags: Tag[]): Record<string, string> {
  const tagById = new Map(tags.map((t) => [t.id, t.name]));
  const totals = new Map<string, number>();
  for (const a of activities) {
    const tagName = a.tagId ? tagById.get(a.tagId) ?? 'Sem tag' : 'Sem tag';
    totals.set(tagName, (totals.get(tagName) ?? 0) + a.durationSeconds);
  }
  return Object.fromEntries(
    [...totals.entries()].map(([k, v]) => [k, formatDurationHuman(v)]),
  );
}

export async function generateWeeklySummary(params: {
  apiKey: string;
  activities: Activity[];
  tags: Tag[];
  periodLabel: string;
}): Promise<string> {
  const { apiKey, activities, tags, periodLabel } = params;
  const items = summarizeActivities(activities, tags);
  const totals = totalsByTag(activities, tags);

  const prompt = `Você é um assistente de produtividade que analisa o tempo registrado por uma pessoa.
Escreva um resumo curto e amigável (em português brasileiro) do período "${periodLabel}".

Dados:
- Total de atividades: ${activities.length}
- Tempo por categoria: ${JSON.stringify(totals, null, 2)}
- Atividades (até 30 mais recentes): ${JSON.stringify(items.slice(0, 30), null, 2)}

Instruções:
1. Comece com uma frase de abertura calorosa (sem clichês).
2. Destaque 2-3 padrões interessantes (categoria dominante, dia mais produtivo, equilíbrio entre áreas).
3. Use no máximo 6 linhas.
4. Use markdown leve (negrito em pontos-chave, sem títulos).
5. Se não houver dados suficientes, diga isso de forma encorajadora em 1-2 frases.`;

  return callGemini(apiKey, prompt, { temperature: 0.7, maxOutputTokens: 600 });
}

interface HabitSummaryItem {
  name: string;
  target: number;
  completedThisWeek: number;
  longestStreak: number;
}

function computeLongestStreak(habit: Habit): number {
  const dates = Object.keys(habit.completions).sort();
  if (dates.length === 0) return 0;
  let longest = 1;
  let current = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]!);
    const cur = new Date(dates[i]!);
    const diff = (cur.getTime() - prev.getTime()) / 86_400_000;
    if (diff === 1) {
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }
  return longest;
}

function completionsThisWeek(habit: Habit): number {
  const today = new Date();
  const weekStart = new Date(today);
  const day = (today.getDay() + 6) % 7; // segunda = 0
  weekStart.setDate(today.getDate() - day);
  weekStart.setHours(0, 0, 0, 0);

  let count = 0;
  for (const dateKey of Object.keys(habit.completions)) {
    const d = new Date(dateKey);
    if (d >= weekStart && d <= today) count += 1;
  }
  return count;
}

export async function generateHabitInsights(params: {
  apiKey: string;
  habits: Habit[];
}): Promise<string> {
  const { apiKey, habits } = params;
  const items: HabitSummaryItem[] = habits
    .filter((h) => !h.archivedAt)
    .map((h) => ({
      name: h.name,
      target: h.targetDaysPerWeek,
      completedThisWeek: completionsThisWeek(h),
      longestStreak: computeLongestStreak(h),
    }));

  const prompt = `Você é um coach de hábitos. Analise os hábitos abaixo e dê um feedback motivacional e específico em português brasileiro.

Hábitos:
${JSON.stringify(items, null, 2)}

Instruções:
1. Para cada hábito, comente em UMA linha: progresso desta semana vs meta + um elogio ou nudge.
2. Use markdown com bullets (- ).
3. Termine com uma única frase final que conecte os hábitos a um padrão maior (consistência, equilíbrio, etc).
4. Não invente dados. Se a lista estiver vazia, sugira 2-3 hábitos iniciais simples.
5. Tom: encorajador, sem ser meloso. Direto.`;

  return callGemini(apiKey, prompt, { temperature: 0.6, maxOutputTokens: 700 });
}

export async function generateImprovementSuggestions(params: {
  apiKey: string;
  activities: Activity[];
  habits: Habit[];
  tags: Tag[];
}): Promise<string> {
  const { apiKey, activities, habits, tags } = params;
  const totals = totalsByTag(activities, tags);
  const habitItems = habits
    .filter((h) => !h.archivedAt)
    .map((h) => ({
      name: h.name,
      target: h.targetDaysPerWeek,
      completedThisWeek: completionsThisWeek(h),
    }));

  const prompt = `Você é um especialista em produtividade pessoal. Com base nos dados abaixo, gere 3 sugestões PRÁTICAS e ACIONÁVEIS de melhoria, em português brasileiro.

Tempo por categoria (últimas atividades): ${JSON.stringify(totals, null, 2)}
Hábitos ativos: ${JSON.stringify(habitItems, null, 2)}
Total de atividades registradas: ${activities.length}

Instruções:
1. Liste exatamente 3 sugestões em formato markdown numerado.
2. Cada sugestão deve ter: um título curto em **negrito**, seguido de 1-2 frases explicando o "porquê" e o "como".
3. As sugestões devem ser específicas aos dados — sem genéricos como "durma mais" sem contexto.
4. Se houver desbalanço entre categorias, mencione.
5. Se faltar dados, sugira maneiras de melhorar o registro.
6. Evite linguagem julgadora.`;

  return callGemini(apiKey, prompt, { temperature: 0.6, maxOutputTokens: 700 });
}
