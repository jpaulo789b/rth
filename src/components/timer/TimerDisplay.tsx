import { useTimerElapsed } from '@/hooks/useTimer';
import { useTimerStore } from '@/stores';
import { formatDurationClock } from '@/utils/format';
import { cn } from '@/utils/cn';

const STATUS_CONFIG = {
  idle: {
    label: 'Aguardando',
    pill: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    dot: 'bg-slate-400',
  },
  running: {
    label: 'Rodando',
    pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    dot: 'bg-emerald-500 animate-pulse',
  },
  paused: {
    label: 'Pausado',
    pill: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
} as const;

export function TimerDisplay() {
  const status = useTimerStore((s) => s.status);
  const elapsedMs = useTimerElapsed();
  const cfg = STATUS_CONFIG[status];

  return (
    <div className="flex flex-col items-center text-center py-6">
      <div
        className={cn(
          'inline-flex items-center gap-2 px-3 h-7 rounded-full text-xs font-medium',
          cfg.pill,
        )}
      >
        <span className={cn('w-2 h-2 rounded-full', cfg.dot)} />
        {cfg.label}
      </div>
      <div className="mt-6 text-6xl sm:text-7xl font-bold tracking-tight tabular-nums text-slate-900 dark:text-slate-100">
        {formatDurationClock(Math.floor(elapsedMs / 1000))}
      </div>
    </div>
  );
}
