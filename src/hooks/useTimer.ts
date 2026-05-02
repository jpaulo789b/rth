import { useEffect, useState } from 'react';
import { useTimerStore } from '@/stores';

/**
 * Tick local que re-renderiza apenas o componente que consome o tempo
 * decorrido. Evita armazenar o "elapsed" no store e disparar re-renders globais.
 *
 * Retorna o tempo decorrido em milissegundos.
 */
export function useTimerElapsed(intervalMs = 250): number {
  const status = useTimerStore((s) => s.status);
  const accumulatedMs = useTimerStore((s) => s.accumulatedMs);
  const startedAt = useTimerStore((s) => s.startedAt);

  const compute = () => {
    if (status === 'running' && startedAt !== null) {
      return accumulatedMs + (Date.now() - startedAt);
    }
    return accumulatedMs;
  };

  const [elapsed, setElapsed] = useState<number>(compute);

  useEffect(() => {
    if (status !== 'running') {
      setElapsed(compute);
      return;
    }
    setElapsed(compute);
    const id = window.setInterval(() => setElapsed(compute), intervalMs);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, startedAt, accumulatedMs, intervalMs]);

  return elapsed;
}
