import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  Sparkles,
  Target,
  Lightbulb,
  KeyRound,
  ArrowRight,
  TimerOff,
} from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState, Button } from '@/components/ui';
import { AnalysisCard } from '@/components/insights';
import {
  useActivityStore,
  useHabitStore,
  useTagStore,
  useGeminiStore,
} from '@/stores';
import {
  generateWeeklySummary,
  generateHabitInsights,
  generateImprovementSuggestions,
  resolveApiKey,
} from '@/services/gemini';
import { getRangeForPeriod, isWithin } from '@/utils/date';

export default function InsightsPage() {
  const activities = useActivityStore((s) => s.activities);
  const habits = useHabitStore((s) => s.habits);
  const tags = useTagStore((s) => s.tags);
  const apiKeyFromStore = useGeminiStore((s) => s.apiKey);

  const apiKey = resolveApiKey(apiKeyFromStore);
  const apiKeyAvailable = Boolean(apiKey);

  const weekRange = getRangeForPeriod('week');
  const weekActivities = activities.filter((a) =>
    isWithin(a.startedAt, weekRange),
  );
  const weekKey = `week-${format(weekRange.start, 'yyyy-ww', { locale: ptBR })}`;
  const periodLabel = `${format(weekRange.start, "dd/MM", { locale: ptBR })} a ${format(
    weekRange.end,
    'dd/MM',
    { locale: ptBR },
  )}`;

  const hasNoData = activities.length === 0 && habits.length === 0;

  return (
    <>
      <Header
        title="Insights IA"
        description="Análises do seu tempo e hábitos geradas pelo Gemini"
      />
      <PageContainer>
        <div className="space-y-6">
          {!apiKeyAvailable && (
            <Card>
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="grid place-items-center w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 shrink-0">
                  <KeyRound className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                    Chave do Gemini não configurada
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Para gerar análises, configure sua chave da API do Google
                    Gemini. É grátis em{' '}
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-600 dark:text-brand-400 underline"
                    >
                      Google AI Studio
                    </a>
                    .
                  </p>
                  <div className="mt-3">
                    <Link to="/configuracoes">
                      <Button
                        size="sm"
                        rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                      >
                        Ir para Configurações
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {hasNoData ? (
            <Card>
              <EmptyState
                icon={TimerOff}
                title="Sem dados para analisar"
                description="Registre atividades ou cadastre hábitos primeiro. Depois volte aqui."
                action={
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Link to="/timer">
                      <Button>Abrir timer</Button>
                    </Link>
                    <Link to="/habitos">
                      <Button variant="outline">Cadastrar hábito</Button>
                    </Link>
                  </div>
                }
              />
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <AnalysisCard
                type="weeklySummary"
                title="Resumo da semana"
                description={`Análise do período de ${periodLabel}`}
                icon={Sparkles}
                contextKey={weekKey}
                apiKeyAvailable={apiKeyAvailable}
                generate={(apiKey) =>
                  generateWeeklySummary({
                    apiKey,
                    activities: weekActivities,
                    tags,
                    periodLabel,
                  })
                }
              />

              <AnalysisCard
                type="habitInsights"
                title="Insights sobre hábitos"
                description="Feedback motivacional e comparativo com sua meta semanal"
                icon={Target}
                contextKey={`habits-${habits.length}-${format(new Date(), 'yyyy-MM-dd')}`}
                apiKeyAvailable={apiKeyAvailable}
                generate={(apiKey) => generateHabitInsights({ apiKey, habits })}
              />

              <AnalysisCard
                type="improvements"
                title="Sugestões de melhoria"
                description="Três sugestões práticas baseadas nos seus dados"
                icon={Lightbulb}
                contextKey={`impr-${activities.length}-${habits.length}`}
                apiKeyAvailable={apiKeyAvailable}
                generate={(apiKey) =>
                  generateImprovementSuggestions({
                    apiKey,
                    activities,
                    habits,
                    tags,
                  })
                }
              />
            </div>
          )}

          <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
            Análises geradas pelo Google Gemini.
            Os dados não saem do seu navegador além da chamada à API.
          </p>
        </div>
      </PageContainer>
    </>
  );
}
