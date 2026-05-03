import { differenceInCalendarDays, eachDayOfInterval, startOfWeek } from 'date-fns';
import type { Habit } from '@/types';
import { toDateKey } from './date';

/**
 * Conta dias completos desta semana (segunda a domingo).
 */
export function completionsThisWeek(habit: Habit, ref: Date = new Date()): number {
  const start = startOfWeek(ref, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start, end: ref });
  return days.reduce(
    (count, day) => count + (habit.completions[toDateKey(day)] ? 1 : 0),
    0,
  );
}

/**
 * Sequência atual: dias consecutivos terminando em "hoje" (ou no último completo
 * se hoje ainda não foi marcado e ontem foi).
 *
 * Regra: se hoje está marcado, conta a partir de hoje para trás.
 *        se hoje não está marcado mas ontem sim, conta a partir de ontem.
 *        senão, sequência = 0.
 */
export function currentStreak(habit: Habit, ref: Date = new Date()): number {
  const todayKey = toDateKey(ref);
  let cursor = new Date(ref);
  if (!habit.completions[todayKey]) {
    cursor.setDate(cursor.getDate() - 1);
    if (!habit.completions[toDateKey(cursor)]) return 0;
  }

  let streak = 0;
  while (habit.completions[toDateKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/**
 * Total de dias únicos completados desde o cadastro.
 */
export function totalCompletions(habit: Habit): number {
  return Object.values(habit.completions).filter(Boolean).length;
}

export function daysSinceCreated(habit: Habit, ref: Date = new Date()): number {
  return Math.max(0, differenceInCalendarDays(ref, new Date(habit.createdAt)));
}
