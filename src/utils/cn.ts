import { clsx, type ClassValue } from 'clsx';

/**
 * Helper para concatenar classes Tailwind condicionalmente.
 * Wrapper fino sobre clsx para manter import consistente em todo o projeto.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
