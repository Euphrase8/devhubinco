import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Globe, ArrowRight, Star, ImageOff } from 'lucide-react';

export interface Project {
  id: number;
  name: string;
  url: string;
  displayUrl: string;
  category: string;
  description: string;
  tags: string[];
  status: 'Live' | 'Production';
  featured?: boolean;
  year: string;
  industry: string;
}

/* ─── SCREENSHOT IMAGE ───────────────────────────────────────────
   Microlink API: no auth needed for basic screenshot capture.
   Returns the screenshot of the live site as a direct image.
   Docs: https://microlink.io/docs/api/parameters/screenshot
────────────────────────────────────────────────────────────────── */
function getScreenshotUrl(siteUrl: string): string {
  const encoded = encodeURIComponent(siteUrl);
  // Using a taller viewport to capture more content for the scroll effect
  return `https://api.microlink.io?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url&type=jpeg&viewport.width=1440&viewport.height=1800&viewport.isMobile=false`;
}

type ImgState = 'loading' | 'loaded' | 'error';

function SiteScreenshot({ project }: { project: Project }) {
  const [state, setState] = useState<ImgState>('loading');
  const src = getScreenshotUrl(project.url);

  return (
    <div className="absolute inset-0 bg-devhub-navy overflow-hidden">
      {/* Skeleton while loading */}
      {state === 'loading' && (
        <div className="absolute inset-0 z-10 flex flex-col gap-2 p-3 animate-pulse">
          <div className="h-4 bg-muted/30 rounded w-3/4" />
          <div className="h-3 bg-muted/20 rounded w-full" />
          <div className="h-3 bg-muted/20 rounded w-5/6" />
          <div className="flex-1 bg-muted/15 rounded-lg mt-1" />
          <div className="grid grid-cols-3 gap-1.5">
            {[1,2,3].map(i => <div key={i} className="h-8 bg-muted/10 rounded" />)}
          </div>
        </div>
      )}

      {/* Error fallback */}
      {state === 'error' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-devhub-navy/95">
          <div className="p-3 rounded-xl bg-muted/20 border border-border/20">
            <ImageOff className="w-5 h-5 text-muted-foreground/50" />
          </div>
          <div className="text-center">
            <p className="text-[10px] font-semibold text-muted-foreground/70 mb-0.5">Screenshot unavailable</p>
            <p className="text-[9px] text-muted-foreground/40">{project.displayUrl}</p>
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-devhub-maroon/20 border border-devhub-maroon/30 text-[9px] font-bold text-devhub-maroon-glow hover:bg-devhub-maroon/30 transition-colors"
          >
            <Globe className="w-2.5 h-2.5" />
            Visit Live Site
          </a>
        </div>
      )}

      {/* Real screenshot from Microlink API */}
      <img
        src={src}
        alt={`Screenshot of ${project.name}`}
        loading="lazy"
        decoding="async"
        onLoad={() => setState('loaded')}
        onError={() => setState('error')}
        className="w-full h-auto min-h-full block transition-opacity duration-500"
        style={{ opacity: state === 'loaded' ? 1 : 0 }}
      />
    </div>
  );
}

/* ─── CARD ───────────────────────────────────────────────────────── */
interface LivePreviewCardProps {
  project: Project;
  index: number;
  onPreview: (project: Project) => void;
}

export default function LivePreviewCard({ project, index, onPreview }: LivePreviewCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
      className="group relative"
    >
      <div
        className="overflow-hidden rounded-2xl border border-border/30
          bg-gradient-to-b from-card to-devhub-navy cursor-pointer
          hover:border-devhub-maroon/50 hover:-translate-y-2
          hover:shadow-[0_24px_60px_-8px_hsl(var(--devhub-maroon)/0.25)]
          transition-all duration-400 ease-out"
        onClick={() => window.open(project.url, '_blank', 'noopener,noreferrer')}
      >
        {/* ── Preview Area (16:9) ── */}
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>

          {/* Browser chrome bar */}
          <div className="absolute top-0 left-0 right-0 h-7 bg-black/70 backdrop-blur-sm flex items-center gap-2 px-3 z-20 border-b border-white/5">
            <div className="flex gap-1.5 flex-shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
            </div>
            <div className="flex-1 mx-1.5">
              <div className="bg-white/8 border border-white/10 rounded-md h-4 flex items-center px-2 max-w-[220px]">
                <Globe className="w-2.5 h-2.5 text-white/30 flex-shrink-0 mr-1" />
                <span className="text-[8px] text-white/40 font-mono truncate">{project.url}</span>
              </div>
            </div>
          </div>

          {/* Screenshot content */}
          <div className="absolute inset-0 top-7 overflow-hidden bg-black/20">
            <div className="w-full h-full transition-transform duration-[3000ms] ease-in-out group-hover:-translate-y-[30%]">
              <SiteScreenshot project={project} />
            </div>
          </div>

          {/* Bottom vignette */}
          <div
            className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none z-10"
            style={{ background: 'linear-gradient(to top, hsl(var(--card)) 0%, transparent 100%)' }}
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 top-7 z-30 flex flex-col items-center justify-center
              opacity-0 group-hover:opacity-100 transition-all duration-300
              pointer-events-none group-hover:pointer-events-auto"
          >
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.75))' }}
            />
            <div className="relative flex gap-4 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                title="Visit Site"
                className="w-12 h-12 rounded-full bg-devhub-maroon text-white flex items-center justify-center hover:bg-devhub-maroon-glow hover:scale-110 transition-all shadow-xl"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
              <button
                onClick={e => { e.stopPropagation(); onPreview(project); }}
                title="Full Preview"
                className="w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all backdrop-blur-md"
              >
                <Eye className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Info ── */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-[9px] font-bold uppercase tracking-widest text-devhub-maroon">
                  {project.category}
                </span>
                <span className="text-muted-foreground/30">·</span>
                <span className="text-[9px] text-muted-foreground">{project.industry}</span>
              </div>
              <h3 className="text-sm font-bold text-foreground group-hover:text-devhub-maroon-glow transition-colors">
                {project.name}
              </h3>
            </div>
            <span className={`flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold border ${
              project.status === 'Live'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-devhub-maroon/10 text-devhub-maroon-glow border-devhub-maroon/20'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${project.status === 'Live' ? 'bg-emerald-400' : 'bg-devhub-maroon-glow'}`} />
              {project.status}
            </span>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed mb-3.5 line-clamp-2">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[9px] font-semibold bg-muted/20 border border-border/25 rounded text-muted-foreground group-hover:border-devhub-maroon/20 group-hover:text-devhub-maroon-glow/60 transition-all"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-border/20">
            <span className="text-[9px] font-mono text-muted-foreground/60 flex items-center gap-1">
              <Globe className="w-2.5 h-2.5" />
              {project.displayUrl}
            </span>
            <span className="flex items-center gap-1 text-[9px] text-devhub-maroon group-hover:text-devhub-maroon-glow group-hover:gap-1.5 transition-all font-bold">
              Open <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {project.featured && (
        <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-devhub-maroon flex items-center justify-center shadow-lg shadow-devhub-maroon/40 z-10">
          <Star className="w-2.5 h-2.5 text-white fill-white" />
        </div>
      )}
    </motion.article>
  );
}
