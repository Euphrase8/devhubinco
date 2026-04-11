import { cn } from '@/lib/utils';

interface SkeletonLoaderProps {
  className?: string;
  rows?: number;
  variant?: 'text' | 'card' | 'avatar' | 'button';
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn('animate-pulse rounded-md bg-muted/40', className)} />
  );
}

export default function SkeletonLoader({ className, rows = 3, variant = 'text' }: SkeletonLoaderProps) {
  if (variant === 'card') {
    return (
      <div className={cn('rounded-2xl border border-border/30 p-6 space-y-4', className)}>
        <Skeleton className="h-12 w-12 rounded-xl" />
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>
    );
  }

  if (variant === 'button') {
    return <Skeleton className={cn('h-10 w-32 rounded-lg', className)} />;
  }

  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn('h-4', i === rows - 1 ? 'w-2/3' : 'w-full')}
        />
      ))}
    </div>
  );
}
