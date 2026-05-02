import { Moon, Sun, Monitor } from 'lucide-react';
import { useUIStore } from '@/stores';
import type { ThemeMode } from '@/stores';
import { cn } from '@/utils/cn';

const ORDER: ThemeMode[] = ['light', 'dark', 'system'];

const ICON_MAP: Record<ThemeMode, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const LABEL: Record<ThemeMode, string> = {
  light: 'Tema claro',
  dark: 'Tema escuro',
  system: 'Tema do sistema',
};

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useUIStore((s) => s.theme);
  const setTheme = useUIStore((s) => s.setTheme);
  const Icon = ICON_MAP[theme];

  const onClick = () => {
    const nextIndex = (ORDER.indexOf(theme) + 1) % ORDER.length;
    setTheme(ORDER[nextIndex]!);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      title={LABEL[theme]}
      aria-label={LABEL[theme]}
      className={cn(
        'inline-flex items-center justify-center w-9 h-9 rounded-lg',
        'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
        'dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800',
        'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
        className,
      )}
    >
      <Icon className="w-4.5 h-4.5" size={18} />
    </button>
  );
}
