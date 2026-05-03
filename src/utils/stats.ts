import { eachDayOfInterval, format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Activity, Tag } from '@/types';
import { COLOR_MAP } from '@/lib/colors';
import { toDateKey, type DateRange } from '@/utils/date';

export interface TagStat {
  tagId: string | null;
  tagName: string;
  color: string;
  hex: string;
  totalSeconds: number;
  /** Percentual em relação ao total agregado (0-100). */
  percent: number;
}

export interface DayStat {
  dateKey: string;
  date: Date;
  /** Label curto para eixo X (ex.: "seg", "1"). */
  label: string;
  totalSeconds: number;
}

const NO_TAG_HEX = COLOR_MAP.slate.hex;

/**
 * Agrega tempo total por tag, em ordem decrescente.
 * Atividades sem tag entram como uma entrada própria com tagId=null.
 */
export function aggregateByTag(
  activities: Activity[],
  tags: Tag[],
): TagStat[] {
  const tagById = new Map(tags.map((t) => [t.id, t]));

  type Bucket = { tagId: string | null; tagName: string; hex: string; color: string; totalSeconds: number };
  const buckets = new Map<string, Bucket>();

  for (const a of activities) {
    const key = a.tagId ?? '__none__';
    const existing = buckets.get(key);
    if (existing) {
      existing.totalSeconds += a.durationSeconds;
      continue;
    }
    if (a.tagId) {
      const tag = tagById.get(a.tagId);
      if (tag) {
        const colors = COLOR_MAP[tag.color];
        buckets.set(key, {
          tagId: tag.id,
          tagName: tag.name,
          color: tag.color,
          hex: colors.hex,
          totalSeconds: a.durationSeconds,
        });
        continue;
      }
    }
    buckets.set(key, {
      tagId: null,
      tagName: 'Sem tag',
      color: 'slate',
      hex: NO_TAG_HEX,
      totalSeconds: a.durationSeconds,
    });
  }

  const total = [...buckets.values()].reduce(
    (sum, b) => sum + b.totalSeconds,
    0,
  );

  return [...buckets.values()]
    .map((b) => ({
      ...b,
      percent: total > 0 ? (b.totalSeconds / total) * 100 : 0,
    }))
    .sort((a, b) => b.totalSeconds - a.totalSeconds);
}

/**
 * Para um intervalo de datas, retorna um item por dia (mesmo dias zerados),
 * com label localizado pt-BR.
 */
export function aggregateByDay(
  activities: Activity[],
  range: DateRange,
  granularity: 'short-weekday' | 'day-number' = 'short-weekday',
): DayStat[] {
  const days = eachDayOfInterval({ start: range.start, end: range.end });
  const byKey = new Map<string, DayStat>(
    days.map((d) => {
      const dateKey = toDateKey(d);
      const label =
        granularity === 'short-weekday'
          ? format(d, 'EEE', { locale: ptBR })
          : format(d, 'd', { locale: ptBR });
      return [dateKey, { dateKey, date: d, label, totalSeconds: 0 }];
    }),
  );

  for (const a of activities) {
    const key = toDateKey(parseISO(a.startedAt));
    const slot = byKey.get(key);
    if (slot) slot.totalSeconds += a.durationSeconds;
  }

  return [...byKey.values()];
}

/**
 * Soma de durationSeconds das atividades fornecidas.
 */
export function sumDuration(activities: Activity[]): number {
  return activities.reduce((sum, a) => sum + a.durationSeconds, 0);
}
