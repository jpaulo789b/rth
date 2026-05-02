import { useEffect } from 'react';
import { useUIStore } from '@/stores';

/**
 * Aplica/remove a classe `dark` no <html> de acordo com:
 * - tema explícito (light/dark) escolhido pelo usuário
 * - preferência do sistema quando o tema é "system"
 *
 * Reage tanto a mudanças no store quanto a mudanças na media query do SO.
 */
export function useDarkMode(): void {
  const theme = useUIStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const apply = () => {
      const isDark = theme === 'dark' || (theme === 'system' && media.matches);
      root.classList.toggle('dark', isDark);
    };

    apply();

    if (theme !== 'system') return;
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
}
