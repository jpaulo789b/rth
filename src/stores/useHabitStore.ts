import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Habit, HabitFormInput } from '@/types';
import { createId } from '@/utils/id';
import { toDateKey } from '@/utils/date';

interface HabitState {
  habits: Habit[];
  addHabit: (input: HabitFormInput) => Habit;
  updateHabit: (id: string, patch: Partial<HabitFormInput>) => void;
  removeHabit: (id: string) => void;
  archiveHabit: (id: string) => void;
  toggleCompletion: (id: string, date?: Date) => void;
  setCompletion: (id: string, date: Date, done: boolean) => void;
  isCompletedOn: (id: string, date: Date) => boolean;
}

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: [],
      addHabit: (input) => {
        const habit: Habit = {
          id: createId(),
          name: input.name.trim(),
          description: input.description.trim(),
          icon: input.icon || 'Sparkles',
          color: input.color,
          targetDaysPerWeek: Math.min(7, Math.max(1, input.targetDaysPerWeek)),
          completions: {},
          createdAt: new Date().toISOString(),
          archivedAt: null,
        };
        set((s) => ({ habits: [...s.habits, habit] }));
        return habit;
      },
      updateHabit: (id, patch) =>
        set((s) => ({
          habits: s.habits.map((h) => (h.id === id ? { ...h, ...patch } : h)),
        })),
      removeHabit: (id) =>
        set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),
      archiveHabit: (id) =>
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id === id ? { ...h, archivedAt: new Date().toISOString() } : h,
          ),
        })),
      toggleCompletion: (id, date = new Date()) => {
        const key = toDateKey(date);
        set((s) => ({
          habits: s.habits.map((h) => {
            if (h.id !== id) return h;
            const next = { ...h.completions };
            if (next[key]) delete next[key];
            else next[key] = true;
            return { ...h, completions: next };
          }),
        }));
      },
      setCompletion: (id, date, done) => {
        const key = toDateKey(date);
        set((s) => ({
          habits: s.habits.map((h) => {
            if (h.id !== id) return h;
            const next = { ...h.completions };
            if (done) next[key] = true;
            else delete next[key];
            return { ...h, completions: next };
          }),
        }));
      },
      isCompletedOn: (id, date) => {
        const habit = get().habits.find((h) => h.id === id);
        if (!habit) return false;
        return Boolean(habit.completions[toDateKey(date)]);
      },
    }),
    {
      name: 'rth.habits',
      version: 1,
    },
  ),
);
