import { Pencil, Trash2, Flame } from 'lucide-react';
import type { Habit } from '@/types';
import { Card } from '@/components/ui';
import { getHabitIcon } from '@/lib/habit-icons';
import { getColorClasses } from '@/lib/colors';
import { completionsThisWeek, currentStreak } from '@/utils/habit-stats';
import { cn } from '@/utils/cn';
import { HabitWeekStrip } from './HabitWeekStrip';

interface HabitCardProps {
  habit: Habit;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
}

export function HabitCard({ habit, onEdit, onDelete }: HabitCardProps) {
  const Icon = getHabitIcon(habit.icon);
  const colors = getColorClasses(habit.color);
  const week = completionsThisWeek(habit);
  const streak = currentStreak(habit);
  const reachedTarget = week >= habit.targetDaysPerWeek;

  return (
    <Card>
      <div className="flex items-start gap-3 mb-4">
        <div
          className={cn(
            'shrink-0 grid place-items-center w-10 h-10 rounded-xl',
            colors.bg,
            colors.text,
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 truncate">
            {habit.name}
          </h3>
          {habit.description && (
            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
              {habit.description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(habit)}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label="Editar hábito"
            title="Editar"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(habit)}
            className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            aria-label="Excluir hábito"
            title="Excluir"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <HabitWeekStrip habit={habit} />

      <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="text-sm">
          <span className="text-slate-500 dark:text-slate-400">Esta semana </span>
          <span
            className={cn(
              'font-semibold tabular-nums',
              reachedTarget
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-900 dark:text-slate-100',
            )}
          >
            {week}/{habit.targetDaysPerWeek}
          </span>
        </div>
        {streak > 0 && (
          <div className="inline-flex items-center gap-1.5 text-sm text-amber-600 dark:text-amber-400">
            <Flame className="w-4 h-4" />
            <span className="font-semibold tabular-nums">{streak}</span>
            <span className="text-slate-500 dark:text-slate-400">
              {streak === 1 ? 'dia' : 'dias'} seguidos
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
