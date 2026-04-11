import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Globe, ArrowRight, Star } from 'lucide-react';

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
  accentClass: string;
  year: string;
  industry: string;
  mockPreview: React.ReactNode;
}

/* ─── MOCK PREVIEW DESIGNS ──────────────────────────────────────── */
// Each project gets a unique CSS-rendered preview simulating the site

export function SmsPortalPreview() {
  return (
    <div className="w-full h-full bg-slate-900 p-3 flex flex-col gap-2 overflow-hidden">
      {/* Top nav */}
      <div className="flex items-center justify-between px-2 py-1 bg-slate-800 rounded-md">
        <div className="flex gap-1.5">
          <div className="w-16 h-2 rounded bg-blue-500/60" />
        </div>
        <div className="flex gap-1.5">
          <div className="w-8 h-2 rounded bg-slate-600" />
          <div className="w-8 h-2 rounded bg-slate-600" />
          <div className="w-10 h-2 rounded bg-blue-500/80" />
        </div>
      </div>
      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-1.5">
        {['Messages Sent', 'Delivered', 'Failed'].map((label, i) => (
          <div key={label} className="bg-slate-800 rounded p-2">
            <div className={`text-xs font-bold ${i === 0 ? 'text-blue-400' : i === 1 ? 'text-green-400' : 'text-red-400'}`}>
              {i === 0 ? '14,282' : i === 1 ? '13,904' : '378'}
            </div>
            <div className="text-[8px] text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>
      {/* Table */}
      <div className="flex-1 bg-slate-800/60 rounded p-2 space-y-1">
        <div className="flex gap-2 mb-1.5 border-b border-slate-700 pb-1">
          {['Recipient', 'Message', 'Status', 'Time'].map(h => (
            <div key={h} className="text-[7px] text-slate-500 flex-1">{h}</div>
          ))}
        </div>
        {[
          { status: 'bg-green-400', time: '10:42' },
          { status: 'bg-green-400', time: '10:41' },
          { status: 'bg-yellow-400', time: '10:40' },
          { status: 'bg-green-400', time: '10:39' },
        ].map((row, i) => (
          <div key={i} className="flex gap-2 items-center">
            <div className="w-12 h-1.5 rounded bg-slate-600 flex-1" />
            <div className="w-16 h-1.5 rounded bg-slate-700 flex-1" />
            <div className={`w-2 h-2 rounded-full ${row.status} flex-shrink-0`} />
            <div className="text-[7px] text-slate-500 flex-1">{row.time}</div>
          </div>
        ))}
      </div>
      {/* Chart accent */}
      <div className="h-8 bg-slate-800 rounded flex items-end gap-0.5 px-2 pb-1 overflow-hidden">
        {[40, 65, 50, 80, 60, 90, 70, 85, 75, 95, 60, 88].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-blue-500/50" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export function TucastaPreview() {
  return (
    <div className="w-full h-full overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a1628 0%, #0d2444 100%)' }}>
      {/* Hero */}
      <div className="p-3 text-center pt-4">
        <div className="w-8 h-8 rounded-full bg-emerald-500/80 mx-auto mb-2 flex items-center justify-center">
          <div className="w-4 h-4 rounded bg-white/80" />
        </div>
        <div className="text-[10px] font-bold text-white/80 mb-1">TUCASA STU</div>
        <div className="text-[8px] text-white/40 max-w-[120px] mx-auto leading-tight">Your trusted real estate solution in Tanzania</div>
        <div className="flex gap-1.5 justify-center mt-2">
          <div className="px-2 py-0.5 rounded bg-emerald-500/80 text-[7px] text-white font-bold">Get Started</div>
          <div className="px-2 py-0.5 rounded border border-white/20 text-[7px] text-white/60">Learn More</div>
        </div>
      </div>
      {/* Feature cards */}
      <div className="grid grid-cols-3 gap-1 px-2 mt-2">
        {['Properties', 'Agents', 'Locations'].map((f, i) => (
          <div key={f} className="bg-white/5 border border-white/10 rounded p-1.5 text-center">
            <div className={`w-4 h-4 rounded mx-auto mb-1 ${i === 0 ? 'bg-emerald-500/50' : i === 1 ? 'bg-blue-500/50' : 'bg-purple-500/50'}`} />
            <div className="text-[7px] text-white/60">{f}</div>
          </div>
        ))}
      </div>
      {/* Property grid */}
      <div className="grid grid-cols-2 gap-1 px-2 mt-2">
        {[1, 2].map(i => (
          <div key={i} className="bg-white/5 rounded overflow-hidden">
            <div className="h-8 bg-emerald-900/60" />
            <div className="p-1">
              <div className="h-1.5 rounded bg-white/20 w-3/4 mb-0.5" />
              <div className="h-1 rounded bg-white/10 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NelaineyPreview() {
  return (
    <div className="w-full h-full overflow-hidden bg-white">
      {/* Nav */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-purple-600" />
          <div className="w-10 h-2 rounded bg-gray-800 ml-1" />
        </div>
        <div className="flex gap-2">
          {[1,2,3].map(i => <div key={i} className="w-6 h-1.5 rounded bg-gray-300" />)}
        </div>
        <div className="w-10 h-2.5 rounded-full bg-purple-600" />
      </div>
      {/* Hero */}
      <div className="px-3 pt-3 pb-2 bg-gradient-to-br from-purple-50 to-white">
        <div className="text-[9px] font-black text-gray-900 leading-tight mb-1">Premium Fashion<br/>& Lifestyle</div>
        <div className="text-[7px] text-gray-500 mb-2">Discover the finest collection<br/>curated for you.</div>
        <div className="flex gap-1.5">
          <div className="px-2 py-1 rounded-full bg-purple-600 text-[7px] text-white font-bold">Shop Now</div>
          <div className="px-2 py-1 rounded-full border border-purple-200 text-[7px] text-purple-600">Explore</div>
        </div>
      </div>
      {/* Grid */}
      <div className="grid grid-cols-3 gap-1 px-2 mt-2">
        {['#e9d5ff', '#ddd6fe', '#ede9fe'].map((bg, i) => (
          <div key={i} className="rounded overflow-hidden">
            <div className="h-8 rounded" style={{ background: bg }} />
            <div className="mt-0.5 space-y-0.5">
              <div className="h-1 rounded bg-gray-200 w-full" />
              <div className="h-1 rounded bg-gray-100 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WolcenPreview() {
  return (
    <div className="w-full h-full overflow-hidden" style={{ background: 'linear-gradient(160deg, #0c0c0c 0%, #1a1008 100%)' }}>
      {/* Top navigation */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-amber-900/30">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded bg-amber-500/80" />
          <div className="text-[8px] font-bold text-white">WOLCEN GROUP</div>
        </div>
        <div className="flex gap-2">
          {['Services', 'About', 'Contact'].map(l => (
            <div key={l} className="text-[7px] text-white/50">{l}</div>
          ))}
        </div>
      </div>
      {/* Hero text */}
      <div className="px-3 pt-3">
        <div className="text-[8px] text-amber-400 uppercase tracking-widest mb-1">Enterprise Solutions</div>
        <div className="text-[11px] font-black text-white leading-tight mb-1.5">
          Building the<br />Future of Business
        </div>
        <div className="text-[7px] text-white/40 mb-2 max-w-[130px] leading-relaxed">
          Comprehensive enterprise services for global organizations.
        </div>
        <div className="flex gap-1.5">
          <div className="px-2.5 py-1 rounded bg-amber-500 text-[7px] text-black font-bold">Our Services</div>
          <div className="px-2.5 py-1 rounded border border-amber-500/40 text-[7px] text-amber-400">Contact Us</div>
        </div>
      </div>
      {/* Service cards */}
      <div className="px-2 mt-3 grid grid-cols-3 gap-1">
        {['Consulting', 'Infrastructure', 'Strategy'].map((s, i) => (
          <div key={s} className="bg-white/5 border border-amber-900/30 rounded p-1.5">
            <div className="w-3 h-3 rounded bg-amber-500/40 mb-1" />
            <div className="text-[7px] text-white/70">{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DevcloudPreview() {
  return (
    <div className="w-full h-full bg-gray-950 p-2 flex flex-col gap-1.5 overflow-hidden font-mono">
      {/* Header */}
      <div className="flex items-center justify-between px-2 py-1 bg-gray-900 rounded border border-gray-800">
        <div className="text-[8px] text-cyan-400 font-bold">DevCloud</div>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <div className="text-[7px] text-green-400">All systems operational</div>
        </div>
      </div>
      {/* Deployment list */}
      <div className="flex-1 bg-gray-900 rounded border border-gray-800 p-1.5 space-y-1">
        {[
          { name: 'api-production', status: 'running', color: 'text-green-400 bg-green-400/10' },
          { name: 'web-frontend', status: 'running', color: 'text-green-400 bg-green-400/10' },
          { name: 'db-replica', status: 'syncing', color: 'text-yellow-400 bg-yellow-400/10' },
          { name: 'worker-queue', status: 'running', color: 'text-green-400 bg-green-400/10' },
        ].map(svc => (
          <div key={svc.name} className="flex items-center justify-between gap-2">
            <div className="text-[7px] text-gray-400 font-mono flex-1">{svc.name}</div>
            <span className={`text-[6px] px-1.5 py-0.5 rounded-full font-bold ${svc.color}`}>{svc.status}</span>
          </div>
        ))}
      </div>
      {/* CPU/RAM bars */}
      <div className="grid grid-cols-2 gap-1">
        {[{ label: 'CPU', val: 42, color: 'bg-cyan-500' }, { label: 'RAM', val: 68, color: 'bg-blue-500' }].map(m => (
          <div key={m.label} className="bg-gray-900 rounded border border-gray-800 p-1.5">
            <div className="flex justify-between mb-1">
              <div className="text-[7px] text-gray-500">{m.label}</div>
              <div className="text-[7px] text-gray-400">{m.val}%</div>
            </div>
            <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
              <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.val}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MadeafPreview() {
  return (
    <div className="w-full h-full overflow-hidden" style={{ background: '#0f0a1a' }}>
      <div className="px-3 pt-3 pb-2 border-b border-purple-900/30">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-rose-500/80" />
          <div className="text-[8px] font-bold text-white">MaDeaf System</div>
          <div className="ml-auto text-[7px] text-rose-400 bg-rose-500/10 border border-rose-500/20 px-1.5 py-0.5 rounded">Automation</div>
        </div>
      </div>
      {/* Workflow steps */}
      <div className="px-2 pt-2 space-y-1">
        {['Trigger: New Client Request', 'Assign Engineer', 'Notify via SMS', 'Update Dashboard', 'Email Invoice'].map((step, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full flex-shrink-0 ${i < 3 ? 'bg-rose-500' : 'bg-gray-700'} flex items-center justify-center`}>
              {i < 3 && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
            </div>
            {i < 4 && <div className="absolute ml-1.5 mt-3 w-px h-3 bg-rose-500/30" style={{ position: 'relative', left: '-8px' }} />}
            <div className={`text-[7px] ${i < 3 ? 'text-white/70' : 'text-white/25'}`}>{step}</div>
          </div>
        ))}
      </div>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-1 px-2 mt-2">
        {[{ label: 'Workflows Run', val: '1,204', color: 'text-rose-400' }, { label: 'Success Rate', val: '99.2%', color: 'text-green-400' }].map(s => (
          <div key={s.label} className="bg-white/5 rounded p-2">
            <div className={`text-[9px] font-bold ${s.color}`}>{s.val}</div>
            <div className="text-[7px] text-white/30">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AheadPreview() {
  return (
    <div className="w-full h-full overflow-hidden" style={{ background: 'linear-gradient(135deg, #12000a 0%, #1a0010 100%)' }}>
      {/* Hero */}
      <div className="relative px-3 pt-4 text-center">
        <div className="absolute inset-0 bg-gradient-radial from-devhub-maroon/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative">
          <div className="text-[7px] font-bold uppercase tracking-widest text-red-400 mb-1">DevHub Inc.</div>
          <div className="text-[11px] font-black text-white leading-tight mb-2">
            Ahead Platform
          </div>
          <div className="text-[7px] text-white/40 max-w-[120px] mx-auto leading-relaxed mb-2">
            Next-generation engineering solutions for tomorrow's problems.
          </div>
        </div>
      </div>
      {/* Feature pills */}
      <div className="flex flex-wrap gap-1 px-3 justify-center mt-1">
        {['AI-Powered', 'Real-time', 'Scalable', 'Secure'].map(f => (
          <div key={f} className="text-[6px] px-1.5 py-0.5 rounded-full border border-red-500/30 text-red-400/70">{f}</div>
        ))}
      </div>
      {/* Project cards */}
      <div className="px-2 mt-3 grid grid-cols-2 gap-1">
        {[
          { name: 'Project Alpha', prog: 78 },
          { name: 'Project Beta', prog: 45 },
        ].map(p => (
          <div key={p.name} className="bg-white/5 border border-red-900/30 rounded p-2">
            <div className="text-[7px] text-white/60 mb-1.5">{p.name}</div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-600 to-rose-400 rounded-full" style={{ width: `${p.prog}%` }} />
            </div>
            <div className="text-[6px] text-white/30 mt-0.5">{p.prog}% complete</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── CARD COMPONENT ────────────────────────────────────────────── */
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
          hover:border-devhub-maroon/50
          hover:-translate-y-2
          hover:shadow-[0_24px_60px_-8px_hsl(var(--devhub-maroon)/0.25)]
          transition-all duration-400 ease-out"
        onClick={() => window.open(project.url, '_blank', 'noopener,noreferrer')}
      >
        {/* ── Preview Window ── */}
        <div className="relative" style={{ paddingBottom: '56.25%' }}>
          <div className="absolute inset-0 overflow-hidden">

            {/* Browser chrome bar */}
            <div className="absolute top-0 left-0 right-0 h-7 bg-black/60 backdrop-blur-sm flex items-center gap-2 px-3 z-20 border-b border-white/5 flex-shrink-0">
              <div className="flex gap-1.5 flex-shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
              </div>
              <div className="flex-1 mx-1">
                <div className="bg-white/8 border border-white/10 rounded-md h-4 flex items-center px-2 max-w-[200px]">
                  <Globe className="w-2.5 h-2.5 text-white/30 flex-shrink-0 mr-1" />
                  <span className="text-[8px] text-white/40 font-mono truncate">{project.url}</span>
                </div>
              </div>
            </div>

            {/* CSS mock preview — always works, no iframe needed */}
            <div className="absolute inset-0 top-7 overflow-hidden">
              {project.mockPreview}
            </div>

            {/* Subtle vignette at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-10"
              style={{ background: 'linear-gradient(to top, hsl(var(--card)) 0%, transparent 100%)' }}
            />

            {/* Hover overlay */}
            <div
              className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3
                opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none
                group-hover:pointer-events-auto"
              style={{ top: '28px' }}
            >
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.82))' }}
              />
              <div className="relative flex gap-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-devhub-maroon text-white text-xs font-bold hover:bg-devhub-maroon-glow transition-colors shadow-lg"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Visit Site
                </a>
                <button
                  onClick={e => { e.stopPropagation(); onPreview(project); }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 border border-white/20 text-white text-xs font-bold hover:bg-white/25 transition-colors backdrop-blur-sm"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Full Preview
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Card Info ── */}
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
              <h3 className="text-sm font-bold text-foreground group-hover:text-devhub-maroon-glow transition-colors leading-snug">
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
                className="px-2 py-0.5 text-[9px] font-semibold bg-muted/20 border border-border/25 rounded text-muted-foreground
                  group-hover:border-devhub-maroon/20 group-hover:text-devhub-maroon-glow/60 transition-all"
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
