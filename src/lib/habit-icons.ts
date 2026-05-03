import {
  Apple,
  BookOpen,
  Brain,
  Bike,
  Code,
  Coffee,
  Droplet,
  Dumbbell,
  Flame,
  Footprints,
  Heart,
  Leaf,
  Moon,
  Music,
  Pencil,
  Sparkles,
  Sun,
  Target,
  Pill,
  Star,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Lista curada de ícones para hábitos. Salvamos o nome (string) no store
 * e resolvemos o componente apenas no momento da renderização — assim
 * conseguimos persistir hábitos sem armazenar referências de função.
 */
export const HABIT_ICON_MAP: Record<string, LucideIcon> = {
  BookOpen,
  Dumbbell,
  Coffee,
  Droplet,
  Moon,
  Sun,
  Music,
  Brain,
  Heart,
  Leaf,
  Flame,
  Code,
  Footprints,
  Apple,
  Pencil,
  Sparkles,
  Target,
  Pill,
  Bike,
  Star,
};

export const HABIT_ICONS: string[] = Object.keys(HABIT_ICON_MAP);

export const DEFAULT_HABIT_ICON = 'Sparkles';

export function getHabitIcon(name: string): LucideIcon {
  return HABIT_ICON_MAP[name] ?? Sparkles;
}
