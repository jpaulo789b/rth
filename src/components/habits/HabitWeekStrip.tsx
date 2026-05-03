import { Check } from 'lucide-react';
import {
  addDays,
  eachDayOfInterval,
  format,
  isAfter,
  startOfDay,
  startOfWeek,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Habit } from '@/types';
import { useHabitStore } from '@/stores';
import { getColorClasses } from '@/lib/colors';
import { toDateKey } from '@/utils/date';
import { cn } from '@/utils/cn';

interface HabitWeekStripProps {
  habit: Habit;
}

export function HabitWeekStrip({ habit }: HabitWeekStripProps) {
  const toggle = useHabitStore((s) => s.toggleCompletion);
  const today = startOfDay(new Date());
  const todayKey = toDateKey(today);
  const colors = getColorClasses(habit.color);

  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const days = eachDayOfInterval({
    start: weekStart,
    end: addDays(weekStart, 6),
  });

  return (
    <div className="grid grid-cols-7 gap-1">
      {days.map((day) => {
        const key = toDateKey(day);
        const isFuture = isAfter(day, today);
        const completed = Boolean(habit.completions[key]);
        const isToday = key === todayKey;
        const dayLabel = format(day, 'eee', { locale: ptBR }).replace('.', '');

        return (
          <button
            key={key}
            type="button"
            disabled={isFuture}
            onClick={() => toggle(habit.id, day)}
            className={cn(
              'flex flex-col items-center gap-1.5 py-1.5 rounded-lg transition-colors',
              isFuture
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-slate-50 dark:hover:bg-slate-800/60',
            )}
            aria-label={`${dayLabel} — ${completed ? 'completo' : 'incompleto'}`}
            aria-pressed={completed}
          >
            <span
              className={cn(
                'text-[10px] uppercase tracking-wide',
                isToday
                  ? 'font-semibold text-slate-900 dark:text-slate-100'
                  : 'text-slate-500 dark:text-slate-400',
              )}
            >
              {dayLabel}
            </span>
            <span
              className={cn(
                'w-7 h-7 rounded-full grid place-items-center transition-colors',
                completed
                  ? `${colors.dot} text-white`
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400',
                isToday &&
                  'ring-2 ring-offset-2 ring-slate-900 dark:ring-slate-100 dark:ring-offset-slate-900',
              )}
            >
              {completed && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
