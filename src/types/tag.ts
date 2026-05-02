/**
 * Tag — categoria associada a uma atividade (ex.: trabalho, estudo, lazer).
 * As cores são tokens semânticos resolvidos em src/lib/colors.ts.
 */
export interface Tag {
  id: string;
  name: string;
  color: TagColor;
  createdAt: string;
}

export type TagColor =
  | 'indigo'
  | 'emerald'
  | 'rose'
  | 'amber'
  | 'sky'
  | 'violet'
  | 'teal'
  | 'orange'
  | 'pink'
  | 'slate';

export const TAG_COLORS: TagColor[] = [
  'indigo',
  'emerald',
  'rose',
  'amber',
  'sky',
  'violet',
  'teal',
  'orange',
  'pink',
  'slate',
];
