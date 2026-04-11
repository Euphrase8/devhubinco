import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  variant?: 'maroon' | 'white-maroon' | 'maroon-glow';
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}

export default function GradientText({ children, variant = 'maroon', className, as: Tag = 'span' }: GradientTextProps) {
  const gradients = {
    'maroon': 'bg-clip-text text-transparent bg-gradient-to-r from-devhub-maroon to-devhub-maroon-glow',
    'white-maroon': 'bg-clip-text text-transparent bg-gradient-to-r from-white via-devhub-maroon-glow to-white',
    'maroon-glow': 'bg-clip-text text-transparent bg-gradient-to-br from-devhub-maroon-glow to-red-400',
  };

  return (
    <Tag className={cn(gradients[variant], className)}>
      {children}
    </Tag>
  );
}
