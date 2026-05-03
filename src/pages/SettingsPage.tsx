import { useState } from 'react';
import {
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  ExternalLink,
  Sun,
  Moon,
  Monitor,
  Trash2,
  Database,
} from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Card, CardHeader, Input, Button, ConfirmDialog } from '@/components/ui';
import {
  useGeminiStore,
  useUIStore,
  useActivityStore,
  useHabitStore,
  useTagStore,
  useTimerStore,
} from '@/stores';
import type { ThemeMode } from '@/stores';
import { resolveApiKey } from '@/services/gemini';
import { cn } from '@/utils/cn';

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: Monitor },
];

export default function SettingsPage() {
  const apiKeyFromStore = useGeminiStore((s) => s.apiKey);
  const setApiKey = useGeminiStore((s) => s.setApiKey);
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);

  const activitiesCount = useActivityStore((s) => s.activities.length);
  const habitsCount = useHabitStore((s) => s.habits.length);
  const tagsCount = useTagStore((s) => s.tags.length);

  const [draftKey, setDraftKey] = useState(apiKeyFromStore ?? '');
  const [showKey, setShowKey] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);

  const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined) ?? '';
  const resolved = resolveApiKey(apiKeyFromStore);
  const usingEnvKey = !apiKeyFromStore && Boolean(envKey);

  const handleSaveKey = () => {
    setApiKey(draftKey || null);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2000);
  };

  const handleClearData = () => {
    useActivityStore.setState({ activities: [] });
    useHabitStore.setState({ habits: [] });
    useTimerStore.setState({
      status: 'idle',
      startedAt: null,
      accumulatedMs: 0,
      description: '',
      tagId: null,
    });
    useGeminiStore.setState((s) => ({ ...s, analyses: {}, errors: {} }));
    setConfirmingClear(false);
  };

  return (
    <>
      <Header
        title="Configurações"
        description="Tema, integração com Gemini e dados"
      />
      <PageContainer maxWidth="md">
        <div className="space-y-4">
          {/* Gemini API Key */}
          <Card>
            <CardHeader
              title={
                <span className="flex items-center gap-2">
                  <KeyRound className="w-4.5 h-4.5 text-brand-600 dark:text-brand-400" size={18} />
                  Integração com Gemini
                </span>
              }
              description="Sua chave fica salva apenas no LocalStorage deste navegador."
            />

            <div className="space-y-3">
              <Input
                label="Chave da API"
                type={showKey ? 'text' : 'password'}
                placeholder="AIza..."
                value={draftKey}
                onChange={(e) => setDraftKey(e.target.value)}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    aria-label={showKey ? 'Ocultar' : 'Mostrar'}
                    title={showKey ? 'Ocultar' : 'Mostrar'}
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
                hint={
                  resolved ? (
                    usingEnvKey ? (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Usando chave do arquivo .env (precedência: UI &gt; .env)
                      </span>
                    ) : (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        Chave configurada
                      </span>
                    )
                  ) : (
                    'Sem chave configurada — análises de IA estão desabilitadas.'
                  )
                }
              />

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-1"
                >
                  Obter chave grátis no AI Studio
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <div className="flex items-center gap-2">
                  {savedFlash && (
                    <span className="text-sm text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Salvo
                    </span>
                  )}
                  <Button onClick={handleSaveKey} size="sm">
                    Salvar
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Theme */}
          <Card>
            <CardHeader
              title="Aparência"
              description="Escolha um tema ou siga o do sistema."
            />
            <div className="grid grid-cols-3 gap-2">
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const selected = theme === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTheme(opt.value)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-2 py-4 rounded-lg border-2 transition-colors',
                      selected
                        ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700',
                    )}
                    aria-pressed={selected}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Data */}
          <Card>
            <CardHeader
              title={
                <span className="flex items-center gap-2">
                  <Database className="w-4.5 h-4.5 text-slate-500" size={18} />
                  Dados
                </span>
              }
              description="Tudo é armazenado localmente no seu navegador."
            />

            <dl className="grid grid-cols-3 gap-3 mb-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2">
                <dt className="text-xs uppercase tracking-wide text-slate-500">Atividades</dt>
                <dd className="text-xl font-semibold tabular-nums">{activitiesCount}</dd>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2">
                <dt className="text-xs uppercase tracking-wide text-slate-500">Hábitos</dt>
                <dd className="text-xl font-semibold tabular-nums">{habitsCount}</dd>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2">
                <dt className="text-xs uppercase tracking-wide text-slate-500">Tags</dt>
                <dd className="text-xl font-semibold tabular-nums">{tagsCount}</dd>
              </div>
            </dl>

            <Button
              variant="danger"
              onClick={() => setConfirmingClear(true)}
              leftIcon={<Trash2 className="w-4 h-4" />}
            >
              Apagar todos os dados
            </Button>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Remove atividades, hábitos e timer. Mantém tema, chave do Gemini e tags padrão.
            </p>
          </Card>

          <p className="text-xs text-center text-slate-400 dark:text-slate-500 pt-2">
            Mini-projeto pós-graduação · ESP T1 ES C4
          </p>
        </div>
      </PageContainer>

      <ConfirmDialog
        open={confirmingClear}
        onClose={() => setConfirmingClear(false)}
        onConfirm={handleClearData}
        title="Apagar todos os dados?"
        description="Esta ação não pode ser desfeita. Atividades, hábitos e o estado do timer serão removidos."
        confirmLabel="Sim, apagar"
        variant="danger"
      />
    </>
  );
}
