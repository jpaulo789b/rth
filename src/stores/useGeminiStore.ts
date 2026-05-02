import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AnalysisType = 'weeklySummary' | 'habitInsights' | 'improvements';

export interface AnalysisResult {
  content: string;
  generatedAt: string;
  /** Identificador do escopo de dados analisados (ex.: 'week-2026-W18'). */
  contextKey: string;
}

interface GeminiState {
  /** Chave informada pelo usuário na tela de Configurações. Tem precedência sobre VITE_GEMINI_API_KEY. */
  apiKey: string | null;
  analyses: Partial<Record<AnalysisType, AnalysisResult>>;
  loading: Partial<Record<AnalysisType, boolean>>;
  errors: Partial<Record<AnalysisType, string | null>>;

  setApiKey: (key: string | null) => void;
  setAnalysis: (type: AnalysisType, result: AnalysisResult) => void;
  setLoading: (type: AnalysisType, value: boolean) => void;
  setError: (type: AnalysisType, message: string | null) => void;
  clearAnalysis: (type: AnalysisType) => void;
}

export const useGeminiStore = create<GeminiState>()(
  persist(
    (set) => ({
      apiKey: null,
      analyses: {},
      loading: {},
      errors: {},
      setApiKey: (apiKey) => set({ apiKey: apiKey?.trim() || null }),
      setAnalysis: (type, result) =>
        set((s) => ({
          analyses: { ...s.analyses, [type]: result },
          errors: { ...s.errors, [type]: null },
        })),
      setLoading: (type, value) =>
        set((s) => ({ loading: { ...s.loading, [type]: value } })),
      setError: (type, message) =>
        set((s) => ({ errors: { ...s.errors, [type]: message } })),
      clearAnalysis: (type) =>
        set((s) => {
          const nextAnalyses = { ...s.analyses };
          delete nextAnalyses[type];
          return { analyses: nextAnalyses };
        }),
    }),
    {
      name: 'rth.gemini',
      version: 1,
      partialize: (s) => ({ apiKey: s.apiKey, analyses: s.analyses }),
    },
  ),
);
