import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TimerStatus = 'idle' | 'running' | 'paused';

interface TimerState {
  status: TimerStatus;
  /**
   * Timestamp (ms) em que o timer voltou a rodar pela última vez.
   * Quando running: tempo decorrido = accumulatedMs + (Date.now() - startedAt).
   */
  startedAt: number | null;
  /** Tempo acumulado em ms entre starts/pauses anteriores. */
  accumulatedMs: number;
  description: string;
  tagId: string | null;

  start: () => void;
  pause: () => void;
  reset: () => void;
  setDescription: (description: string) => void;
  setTagId: (tagId: string | null) => void;
  /**
   * Snapshot do tempo atual em ms — chamado pelo hook useTimer a cada tick.
   * Não mantém estado reativo de "elapsed" no store para evitar re-renders globais.
   */
  getElapsedMs: () => number;
  /**
   * Captura o estado atual em segundos para criação de Activity.
   */
  snapshotForSave: () => {
    description: string;
    tagId: string | null;
    durationSeconds: number;
    startedAtISO: string;
  };
}

const INITIAL: Pick<
  TimerState,
  'status' | 'startedAt' | 'accumulatedMs' | 'description' | 'tagId'
> = {
  status: 'idle',
  startedAt: null,
  accumulatedMs: 0,
  description: '',
  tagId: null,
};

export const useTimerStore = create<TimerState>()(
  persist(
    (set, get) => ({
      ...INITIAL,
      start: () => {
        const { status } = get();
        if (status === 'running') return;
        set({ status: 'running', startedAt: Date.now() });
      },
      pause: () => {
        const { status, startedAt, accumulatedMs } = get();
        if (status !== 'running' || startedAt === null) return;
        const additional = Date.now() - startedAt;
        set({
          status: 'paused',
          startedAt: null,
          accumulatedMs: accumulatedMs + additional,
        });
      },
      reset: () => set({ ...INITIAL }),
      setDescription: (description) => set({ description }),
      setTagId: (tagId) => set({ tagId }),
      getElapsedMs: () => {
        const { status, startedAt, accumulatedMs } = get();
        if (status === 'running' && startedAt !== null) {
          return accumulatedMs + (Date.now() - startedAt);
        }
        return accumulatedMs;
      },
      snapshotForSave: () => {
        const { description, tagId, status, startedAt, accumulatedMs } = get();
        const totalMs =
          status === 'running' && startedAt !== null
            ? accumulatedMs + (Date.now() - startedAt)
            : accumulatedMs;
        // Se ainda rodando, o início real foi há totalMs atrás.
        const startedAtISO = new Date(Date.now() - totalMs).toISOString();
        return {
          description,
          tagId,
          durationSeconds: Math.floor(totalMs / 1000),
          startedAtISO,
        };
      },
    }),
    {
      name: 'rth.timer',
      version: 1,
    },
  ),
);
