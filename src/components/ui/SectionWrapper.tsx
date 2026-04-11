import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  navy?: boolean;
  pattern?: 'grid' | 'dots' | 'none';
}

export default function SectionWrapper({ children, className, id, navy = false, pattern = 'none' }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'section-padding relative overflow-hidden',
        navy ? 'bg-devhub-navy' : 'bg-background',
        className
      )}
    >
      {pattern === 'grid' && <div className="absolute inset-0 bg-grid opacity-20" />}
      {pattern === 'dots' && <div className="absolute inset-0 bg-dots opacity-30" />}
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-devhub-maroon/3 blur-3xl pointer-events-none" />
      <div className="container-wide relative">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({ eyebrow, title, subtitle, centered = true, className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn('max-w-3xl mb-16', centered && 'mx-auto text-center', className)}
    >
      {eyebrow && (
        <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-muted-foreground leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
