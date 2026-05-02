import {
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export type Period = 'day' | 'week' | 'month';

export interface DateRange {
  start: Date;
  end: Date;
}

export function getRangeForPeriod(period: Period, ref: Date = new Date()): DateRange {
  switch (period) {
    case 'day':
      return { start: startOfDay(ref), end: endOfDay(ref) };
    case 'week':
      return {
        start: startOfWeek(ref, { weekStartsOn: 1 }),
        end: endOfWeek(ref, { weekStartsOn: 1 }),
      };
    case 'month':
      return { start: startOfMonth(ref), end: endOfMonth(ref) };
  }
}

export function isWithin(date: string | Date, range: DateRange): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return isWithinInterval(d, { start: range.start, end: range.end });
}

export function toDateKey(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'yyyy-MM-dd');
}

export function formatDate(date: string | Date, pattern = "dd 'de' MMMM"): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, pattern, { locale: ptBR });
}

export function formatDateTime(date: string | Date): string {
  return formatDate(date, "dd/MM/yyyy 'às' HH:mm");
}
