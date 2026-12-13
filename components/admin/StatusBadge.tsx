import { ContentStatus } from '@prisma/client';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: ContentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isPublished = status === 'PUBLISHED';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide uppercase',
        isPublished
          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
          : 'bg-amber-50 text-amber-700 border border-amber-200/80',
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full',
          isPublished ? 'bg-emerald-500' : 'bg-amber-500'
        )}
      />
      {isPublished ? 'Published' : 'Draft'}
    </span>
  );
}