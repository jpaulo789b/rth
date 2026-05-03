import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { RefreshCw, Sparkles, AlertCircle } from 'lucide-react';
import { Card, CardHeader, Button, Spinner } from '@/components/ui';
import { useGeminiStore } from '@/stores';
import type { AnalysisType } from '@/stores';
import { GeminiError, resolveApiKey } from '@/services/gemini';
import { formatDateTime } from '@/utils/date';
import { MarkdownLite } from './MarkdownLite';

interface AnalysisCardProps {
  type: AnalysisType;
  title: string;
  description: string;
  icon: LucideIcon;
  contextKey: string;
  generate: (apiKey: string) => Promise<string>;
  /** Se a chave não estiver configurada, exibe estado bloqueado. */
  apiKeyAvailable: boolean;
}

export function AnalysisCard({
  type,
  title,
  description,
  icon: Icon,
  contextKey,
  generate,
  apiKeyAvailable,
}: AnalysisCardProps) {
  const apiKeyFromStore = useGeminiStore((s) => s.apiKey);
  const cached = useGeminiStore((s) => s.analyses[type]);
  const loading = useGeminiStore((s) => s.loading[type] ?? false);
  const error = useGeminiStore((s) => s.errors[type] ?? null);
  const setAnalysis = useGeminiStore((s) => s.setAnalysis);
  const setLoading = useGeminiStore((s) => s.setLoading);
  const setError = useGeminiStore((s) => s.setError);

  const [isFresh, setIsFresh] = useState(false);

  const isStale = cached && cached.contextKey !== contextKey;

  const handleRun = async () => {
    const apiKey = resolveApiKey(apiKeyFromStore);
    if (!apiKey) {
      setError(type, 'Chave do Gemini não configurada.');
      return;
    }
    setLoading(type, true);
    setError(type, null);
    try {
      const content = await generate(apiKey);
      setAnalysis(type, {
        content,
        generatedAt: new Date().toISOString(),
        contextKey,
      });
      setIsFresh(true);
      window.setTimeout(() => setIsFresh(false), 1500);
    } catch (err) {
      const message =
        err instanceof GeminiError
          ? err.message
          : `Erro inesperado: ${(err as Error).message}`;
      setError(type, message);
    } finally {
      setLoading(type, false);
    }
  };

  const buttonLabel = cached ? 'Atualizar análise' : 'Gerar análise';

  return (
    <Card>
      <CardHeader
        title={
          <span className="flex items-center gap-2">
            <Icon className="w-4.5 h-4.5 text-brand-600 dark:text-brand-400" size={18} />
            {title}
          </span>
        }
        description={description}
        action={
          <Button
            size="sm"
            variant={cached ? 'outline' : 'primary'}
            onClick={handleRun}
            disabled={!apiKeyAvailable || loading}
            loading={loading}
            leftIcon={
              !loading && (cached ? <RefreshCw className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />)
            }
          >
            {loading ? 'Analisando...' : buttonLabel}
          </Button>
        }
      />

      {error && (
        <div className="mb-4 flex items-start gap-2 px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-900/50 text-sm text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!cached && !loading && !error && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {apiKeyAvailable
            ? 'Clique em "Gerar análise" para que o Gemini examine seus dados.'
            : 'Configure sua chave em Configurações para liberar esta análise.'}
        </p>
      )}

      {loading && !cached && (
        <div className="py-4 flex justify-center">
          <Spinner label="Consultando Gemini..." />
        </div>
      )}

      {cached && (
        <div>
          {isStale && (
            <p className="text-xs text-amber-700 dark:text-amber-400 mb-3 inline-flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              Análise pode estar desatualizada — clique em "Atualizar".
            </p>
          )}
          <div className={isFresh ? 'animate-fade-in' : ''}>
            <MarkdownLite text={cached.content} />
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-4">
            Gerado em {formatDateTime(cached.generatedAt)}
          </p>
        </div>
      )}
    </Card>
  );
}
