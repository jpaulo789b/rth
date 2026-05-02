import type { Tag } from '@/types';
import { getColorClasses } from '@/lib/colors';
import { cn } from '@/utils/cn';

interface TagBadgeProps {
  tag?: Tag | null;
  size?: 'sm' | 'md';
  className?: string;
}

export function TagBadge({ tag, size = 'sm', className }: TagBadgeProps) {
  const color = tag?.color ?? 'slate';
  const cls = getColorClasses(color);
  const label = tag?.name ?? 'Sem tag';
  const sizeCls =
    size === 'md' ? 'h-7 px-2.5 text-sm' : 'h-6 px-2 text-xs';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        cls.bg,
        cls.text,
        sizeCls,
        className,
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', cls.dot)} />
      {label}
    </span>
  );
}
