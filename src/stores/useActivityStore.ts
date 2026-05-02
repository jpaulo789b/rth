import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Activity, ActivityFormInput, ActivitySource } from '@/types';
import { createId } from '@/utils/id';

interface ActivityState {
  activities: Activity[];
  addActivity: (input: ActivityFormInput, source?: ActivitySource) => Activity;
  updateActivity: (id: string, patch: Partial<ActivityFormInput>) => void;
  removeActivity: (id: string) => void;
  getActivity: (id: string) => Activity | undefined;
}

export const useActivityStore = create<ActivityState>()(
  persist(
    (set, get) => ({
      activities: [],
      addActivity: (input, source = 'manual') => {
        const now = new Date().toISOString();
        const startedAt = input.startedAt;
        const endedAtDate = new Date(
          new Date(startedAt).getTime() + input.durationSeconds * 1000,
        );
        const activity: Activity = {
          id: createId(),
          description: input.description.trim(),
          tagId: input.tagId,
          startedAt,
          endedAt: endedAtDate.toISOString(),
          durationSeconds: Math.max(0, Math.floor(input.durationSeconds)),
          source,
          createdAt: now,
          updatedAt: now,
        };
        set((s) => ({
          activities: [activity, ...s.activities].sort(
            (a, b) =>
              new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
          ),
        }));
        return activity;
      },
      updateActivity: (id, patch) =>
        set((s) => ({
          activities: s.activities.map((a) => {
            if (a.id !== id) return a;
            const next: Activity = {
              ...a,
              ...patch,
              updatedAt: new Date().toISOString(),
            };
            // Recompute endedAt if startedAt or duration changed.
            if (patch.startedAt !== undefined || patch.durationSeconds !== undefined) {
              const startedAtMs = new Date(next.startedAt).getTime();
              next.endedAt = new Date(
                startedAtMs + next.durationSeconds * 1000,
              ).toISOString();
            }
            return next;
          }),
        })),
      removeActivity: (id) =>
        set((s) => ({ activities: s.activities.filter((a) => a.id !== id) })),
      getActivity: (id) => get().activities.find((a) => a.id === id),
    }),
    {
      name: 'rth.activities',
      version: 1,
    },
  ),
);
