import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Maximize2, Loader2, Globe, AlertTriangle } from 'lucide-react';
import type { Project } from './LivePreviewCard';

interface PreviewModalProps {
  project: Project;
  onClose: () => void;
}

type LoadState = 'loading' | 'loaded' | 'blocked';

export default function PreviewModal({ project, onClose }: PreviewModalProps) {
  const [loadState, setLoadState] = useState<LoadState>('loading');

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Timeout fallback for blocked iframes
  useEffect(() => {
    const t = setTimeout(() => {
      setLoadState(prev => prev === 'loading' ? 'blocked' : prev);
    }, 10000);
    return () => clearTimeout(t);
  }, []);

  const handleLoad = useCallback(() => {
    setLoadState('loaded');
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 24 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="relative w-full max-w-6xl h-[85vh] bg-devhub-navy border border-border/50 rounded-3xl overflow-hidden shadow-[0_0_100px_-20px_rgba(0,0,0,0.5)] flex flex-col"
          onClick={e => e.stopPropagation()}
        >
          {/* ── Header / Browser Bar ── */}
          <div className="flex items-center gap-3 px-4 py-2 border-b border-border/20 bg-background/50 backdrop-blur-xl flex-shrink-0">
            {/* Traffic lights */}
            <div className="flex gap-1.5">
              <button
                onClick={onClose}
                className="w-3.5 h-3.5 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors flex items-center justify-center group"
                title="Close"
              >
                <X className="w-2 h-2 text-red-900 opacity-0 group-hover:opacity-100" />
              </button>
              <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80" />
              <span className="w-3.5 h-3.5 rounded-full bg-green-500/80" />
            </div>

            {/* URL bar */}
            <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 min-w-0">
              <Globe className="w-3 h-3 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground font-mono truncate">{project.url}</span>
              {loadState === 'loading' && (
                <Loader2 className="w-3 h-3 text-muted-foreground animate-spin ml-auto flex-shrink-0" />
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-devhub-maroon/20 border border-devhub-maroon/30 text-xs font-semibold text-devhub-maroon-glow hover:bg-devhub-maroon/30 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                New Tab
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted/30 transition-colors text-muted-foreground hover:text-foreground"
                title="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ── iframe Area ── */}
          <div className="relative flex-1 bg-black/20">
            {/* Loading skeleton */}
            {loadState === 'loading' && (
              <div className="absolute inset-0 z-10 bg-devhub-navy flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-devhub-maroon/15 border border-devhub-maroon/25 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 text-devhub-maroon-glow animate-spin" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground mb-1">Loading Preview</p>
                  <p className="text-xs text-muted-foreground">{project.displayUrl}</p>
                </div>
                {/* Skeleton lines */}
                <div className="w-full max-w-md px-8 space-y-3 mt-4 opacity-40">
                  <div className="h-4 bg-muted/40 rounded animate-pulse" />
                  <div className="h-3 bg-muted/30 rounded animate-pulse w-4/5" />
                  <div className="h-3 bg-muted/20 rounded animate-pulse w-3/5" />
                  <div className="mt-4 h-24 bg-muted/15 rounded-xl animate-pulse" />
                </div>
              </div>
            )}

            {/* Blocked fallback */}
            {loadState === 'blocked' && (
              <div className="absolute inset-0 z-10 bg-devhub-navy flex flex-col items-center justify-center gap-4">
                <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                  <AlertTriangle className="w-8 h-8 text-yellow-400" />
                </div>
                <div className="text-center max-w-sm">
                  <h3 className="font-bold text-foreground mb-2">Preview Blocked</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {project.name} has configured headers that prevent embedding.
                    Visit the live site to see it in full.
                  </p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 btn-primary px-6 py-3 rounded-xl text-sm font-bold text-white"
                  >
                    <ExternalLink className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Open {project.displayUrl}</span>
                  </a>
                </div>
              </div>
            )}

            {/* iframe — full size, no scaling */}
            <iframe
              src={project.url}
              title={project.name}
              onLoad={handleLoad}
              onError={() => setLoadState('blocked')}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className="w-full h-full border-0"
              style={{
                opacity: loadState === 'loaded' ? 1 : 0,
                transition: 'opacity 0.5s ease',
              }}
            />
          </div>

          {/* ── Footer ── */}
          <div className="flex items-center justify-between px-5 py-2.5 border-t border-border/20 bg-background/50 backdrop-blur-xl flex-shrink-0">
            <div>
              <p className="text-sm font-bold text-foreground">{project.name}</p>
              <p className="text-xs text-muted-foreground">{project.category} · {project.year} · {project.industry}</p>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-5 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Visit Live Site</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
