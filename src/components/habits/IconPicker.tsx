import { HABIT_ICONS, getHabitIcon } from '@/lib/habit-icons';
import { cn } from '@/utils/cn';

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
  label?: string;
}

export function IconPicker({ value, onChange, label = 'Ícone' }: IconPickerProps) {
  return (
    <div>
      <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        {label}
      </span>
      <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
        {HABIT_ICONS.map((name) => {
          const Icon = getHabitIcon(name);
          const selected = value === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => onChange(name)}
              className={cn(
                'aspect-square grid place-items-center rounded-lg border-2 transition-colors',
                selected
                  ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700',
              )}
              aria-label={name}
              aria-pressed={selected}
            >
              <Icon className="w-4.5 h-4.5" size={18} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
