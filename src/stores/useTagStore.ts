import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Tag, TagColor } from '@/types';
import { createId } from '@/utils/id';

interface TagState {
  tags: Tag[];
  addTag: (input: { name: string; color: TagColor }) => Tag;
  updateTag: (id: string, patch: Partial<Pick<Tag, 'name' | 'color'>>) => void;
  removeTag: (id: string) => void;
  getTag: (id: string | null) => Tag | undefined;
}

const SEED_TAGS: Tag[] = [
  { id: 'seed-trabalho', name: 'Trabalho', color: 'indigo', createdAt: new Date().toISOString() },
  { id: 'seed-estudo', name: 'Estudo', color: 'violet', createdAt: new Date().toISOString() },
  { id: 'seed-saude', name: 'Saúde', color: 'emerald', createdAt: new Date().toISOString() },
  { id: 'seed-lazer', name: 'Lazer', color: 'amber', createdAt: new Date().toISOString() },
  { id: 'seed-familia', name: 'Família', color: 'rose', createdAt: new Date().toISOString() },
  { id: 'seed-pessoal', name: 'Pessoal', color: 'sky', createdAt: new Date().toISOString() },
];

export const useTagStore = create<TagState>()(
  persist(
    (set, get) => ({
      tags: SEED_TAGS,
      addTag: ({ name, color }) => {
        const tag: Tag = {
          id: createId(),
          name: name.trim(),
          color,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ tags: [...s.tags, tag] }));
        return tag;
      },
      updateTag: (id, patch) =>
        set((s) => ({
          tags: s.tags.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),
      removeTag: (id) =>
        set((s) => ({ tags: s.tags.filter((t) => t.id !== id) })),
      getTag: (id) => (id ? get().tags.find((t) => t.id === id) : undefined),
    }),
    {
      name: 'rth.tags',
      version: 1,
    },
  ),
);
