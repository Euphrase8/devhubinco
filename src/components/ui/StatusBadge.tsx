import { cn } from '@/lib/utils';

type StatusVariant = 'active' | 'pending' | 'completed' | 'cancelled' | 'in_progress' | 'draft' | 'published';

interface StatusBadgeProps {
  status: StatusVariant | string;
  className?: string;
  size?: 'sm' | 'md';
}

const variantMap: Record<string, string> = {
  active: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  pending: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  completed: 'bg-green-500/15 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/15 text-red-400 border-red-500/30',
  in_progress: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  draft: 'bg-muted/40 text-muted-foreground border-border/50',
  published: 'bg-devhub-maroon/15 text-devhub-maroon-glow border-devhub-maroon/30',
};

const dotMap: Record<string, string> = {
  active: 'bg-emerald-400',
  pending: 'bg-yellow-400',
  completed: 'bg-green-400',
  cancelled: 'bg-red-400',
  in_progress: 'bg-blue-400',
  draft: 'bg-muted-foreground',
  published: 'bg-devhub-maroon-glow',
};

export default function StatusBadge({ status, className, size = 'sm' }: StatusBadgeProps) {
  const key = status.toLowerCase().replace(' ', '_');
  const styles = variantMap[key] || variantMap['draft'];
  const dot = dotMap[key] || dotMap['draft'];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium capitalize',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        styles,
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', dot)} />
      {status.replace('_', ' ')}
    </span>
  );
}
