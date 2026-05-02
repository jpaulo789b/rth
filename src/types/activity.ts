/**
 * Activity — registro de uma sessão de tempo gasto numa atividade.
 * Pode ser criada via timer (start/stop) ou manualmente.
 *
 * - durationSeconds é a fonte da verdade para totais.
 * - startedAt é sempre obrigatório (data/hora de início).
 * - endedAt é opcional para registros manuais que só informam duração.
 */
export interface Activity {
  id: string;
  description: string;
  tagId: string | null;
  startedAt: string;
  endedAt: string | null;
  durationSeconds: number;
  source: ActivitySource;
  createdAt: string;
  updatedAt: string;
}

export type ActivitySource = 'timer' | 'manual';

export interface ActivityFormInput {
  description: string;
  tagId: string | null;
  startedAt: string;
  durationSeconds: number;
}
