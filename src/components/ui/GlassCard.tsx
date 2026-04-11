import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  animate?: boolean;
  delay?: number;
  onClick?: () => void;
}

export default function GlassCard({ children, className, hover = false, animate = true, delay = 0, onClick }: GlassCardProps) {
  const base = (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl border border-border/30 bg-gradient-to-b from-card to-devhub-navy backdrop-blur-sm',
        hover && 'cursor-pointer hover:border-devhub-maroon/40 hover:shadow-[0_0_30px_hsl(var(--devhub-maroon)/0.15)] transition-all duration-300',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );

  if (!animate) return base;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onClick={onClick}
      className={cn(
        'rounded-2xl border border-border/30 bg-gradient-to-b from-card to-devhub-navy backdrop-blur-sm',
        hover && 'cursor-pointer hover:border-devhub-maroon/40 hover:shadow-[0_0_30px_hsl(var(--devhub-maroon)/0.15)] transition-all duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
