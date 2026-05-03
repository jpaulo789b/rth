/**
 * Habit — hábito recorrente que pode ser marcado como concluído por dia.
 *
 * completions é um Record<dateISO, true> para lookup O(1) em dias específicos.
 * Usar string ISO (YYYY-MM-DD) como chave evita problemas de timezone.
 */
export interface Habit {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: HabitColor;
  targetDaysPerWeek: number;
  completions: Record<string, boolean>;
  createdAt: string;
  archivedAt: string | null;
}

export type HabitColor =
  | 'indigo'
  | 'emerald'
  | 'rose'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'teal'
  | 'orange';

export const HABIT_COLORS: HabitColor[] = [
  'indigo',
  'emerald',
  'rose',
  'amber',
  'sky',
  'violet',
  'teal',
  'orange',
];

export interface HabitFormInput {
  name: string;
  description: string;
  icon: string;
  color: HabitColor;
  targetDaysPerWeek: number;
}
