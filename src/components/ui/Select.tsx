import { forwardRef, useId } from 'react';
import type { SelectHTMLAttributes, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, className, id, children, ...rest }, ref) => {
    const reactId = useId();
    const selectId = id ?? reactId;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              'block w-full h-10 rounded-lg border bg-white pl-3 pr-9 text-sm text-slate-900 appearance-none transition-colors',
              'border-slate-300 hover:border-slate-400',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
              'dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100 dark:hover:border-slate-600',
              error && 'border-rose-500 focus:ring-rose-500',
              className,
            )}
            aria-invalid={Boolean(error) || undefined}
            {...rest}
          >
            {children}
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
        {error ? (
          <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">{error}</p>
        ) : hint ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{hint}</p>
        ) : null}
      </div>
    );
  },
);
Select.displayName = 'Select';
