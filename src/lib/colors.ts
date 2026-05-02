import type { TagColor } from '@/types/tag';
import type { HabitColor } from '@/types/habit';

type ColorToken = TagColor | HabitColor;

interface ColorClassMap {
  bg: string;
  text: string;
  border: string;
  ring: string;
  dot: string;
  hex: string;
}

/**
 * Mapeia tokens semânticos de cor para classes Tailwind concretas.
 * Centralizar aqui evita strings de classe espalhadas pelo código
 * e garante que o purge do Tailwind detecte todas as variações.
 */
export const COLOR_MAP: Record<ColorToken, ColorClassMap> = {
  indigo: {
    bg: 'bg-indigo-100 dark:bg-indigo-900/40',
    text: 'text-indigo-700 dark:text-indigo-300',
    border: 'border-indigo-300 dark:border-indigo-700',
    ring: 'ring-indigo-500',
    dot: 'bg-indigo-500',
    hex: '#6366f1',
  },
  emerald: {
    bg: 'bg-emerald-100 dark:bg-emerald-900/40',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-300 dark:border-emerald-700',
    ring: 'ring-emerald-500',
    dot: 'bg-emerald-500',
    hex: '#10b981',
  },
  rose: {
    bg: 'bg-rose-100 dark:bg-rose-900/40',
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-300 dark:border-rose-700',
    ring: 'ring-rose-500',
    dot: 'bg-rose-500',
    hex: '#f43f5e',
  },
  amber: {
    bg: 'bg-amber-100 dark:bg-amber-900/40',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-300 dark:border-amber-700',
    ring: 'ring-amber-500',
    dot: 'bg-amber-500',
    hex: '#f59e0b',
  },
  sky: {
    bg: 'bg-sky-100 dark:bg-sky-900/40',
    text: 'text-sky-700 dark:text-sky-300',
    border: 'border-sky-300 dark:border-sky-700',
    ring: 'ring-sky-500',
    dot: 'bg-sky-500',
    hex: '#0ea5e9',
  },
  violet: {
    bg: 'bg-violet-100 dark:bg-violet-900/40',
    text: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-300 dark:border-violet-700',
    ring: 'ring-violet-500',
    dot: 'bg-violet-500',
    hex: '#8b5cf6',
  },
  teal: {
    bg: 'bg-teal-100 dark:bg-teal-900/40',
    text: 'text-teal-700 dark:text-teal-300',
    border: 'border-teal-300 dark:border-teal-700',
    ring: 'ring-teal-500',
    dot: 'bg-teal-500',
    hex: '#14b8a6',
  },
  orange: {
    bg: 'bg-orange-100 dark:bg-orange-900/40',
    text: 'text-orange-700 dark:text-orange-300',
    border: 'border-orange-300 dark:border-orange-700',
    ring: 'ring-orange-500',
    dot: 'bg-orange-500',
    hex: '#f97316',
  },
  pink: {
    bg: 'bg-pink-100 dark:bg-pink-900/40',
    text: 'text-pink-700 dark:text-pink-300',
    border: 'border-pink-300 dark:border-pink-700',
    ring: 'ring-pink-500',
    dot: 'bg-pink-500',
    hex: '#ec4899',
  },
  slate: {
    bg: 'bg-slate-100 dark:bg-slate-800',
    text: 'text-slate-700 dark:text-slate-300',
    border: 'border-slate-300 dark:border-slate-700',
    ring: 'ring-slate-500',
    dot: 'bg-slate-500',
    hex: '#64748b',
  },
};

export function getColorClasses(color: ColorToken): ColorClassMap {
  return COLOR_MAP[color] ?? COLOR_MAP.slate;
}
