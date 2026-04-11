import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Eye, Globe, CheckCircle, Zap, Monitor,
  TrendingUp, Star, Filter, LayoutGrid
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LivePreviewCard, {
  type Project,
  SmsPortalPreview,
  TucastaPreview,
  NelaineyPreview,
  WolcenPreview,
  DevcloudPreview,
  MadeafPreview,
  AheadPreview,
} from '@/components/portfolio/LivePreviewCard';
import PreviewModal from '@/components/portfolio/PreviewModal';

/* ─── PROJECT DATA ──────────────────────────────────────────────── */
const projects: Project[] = [
  {
    id: 1,
    name: 'TuCasa STU SMS Portal',
    url: 'https://sms.tucasastu.com',
    displayUrl: 'sms.tucasastu.com',
    category: 'SaaS Platform',
    description: 'Enterprise SMS management platform with client portal, bulk messaging engine, real-time delivery tracking, and usage analytics for TUCASA STU.',
    tags: ['SMS API', 'Dashboard', 'React', 'SaaS', 'Analytics'],
    status: 'Live',
    featured: true,
    accentClass: 'from-blue-700 to-indigo-900',
    year: '2025',
    industry: 'Communications',
    mockPreview: <SmsPortalPreview />,
  },
  {
    id: 2,
    name: 'TuCasa STU',
    url: 'https://tucasastu.com',
    displayUrl: 'tucasastu.com',
    category: 'Corporate Website',
    description: 'Corporate digital presence for TUCASA STU — featuring properties showcase, company mission, team profiles, and streamlined professional branding.',
    tags: ['Corporate', 'React', 'SEO', 'Responsive', 'Real Estate'],
    status: 'Live',
    featured: false,
    accentClass: 'from-emerald-700 to-teal-900',
    year: '2025',
    industry: 'Real Estate',
    mockPreview: <TucastaPreview />,
  },
  {
    id: 3,
    name: 'Nelainey',
    url: 'https://nelainey.co.tz',
    displayUrl: 'nelainey.co.tz',
    category: 'Brand Website',
    description: 'Brand-focused business website with premium UI design, optimized customer engagement flows, and performance-first architecture for a leading Tanzanian brand.',
    tags: ['Branding', 'Next.js', 'SEO', 'Performance', 'Tanzania'],
    status: 'Live',
    featured: false,
    accentClass: 'from-purple-700 to-violet-900',
    year: '2025',
    industry: 'Retail',
    mockPreview: <NelaineyPreview />,
  },
  {
    id: 4,
    name: 'Wolcen Group',
    url: 'https://wolcengroup.com',
    displayUrl: 'wolcengroup.com',
    category: 'Enterprise Website',
    description: 'Enterprise service platform with multi-page architecture, professional service cards, and high-conversion landing design for the Wolcen Group.',
    tags: ['Enterprise', 'Corporate', 'Laravel', 'React', 'Multi-page'],
    status: 'Live',
    featured: true,
    accentClass: 'from-amber-700 to-orange-900',
    year: '2024',
    industry: 'Corporate Services',
    mockPreview: <WolcenPreview />,
  },
  {
    id: 5,
    name: 'DevCloud',
    url: 'https://devcloud.devhubinc.com',
    displayUrl: 'devcloud.devhubinc.com',
    category: 'Infrastructure Dashboard',
    description: 'Cloud infrastructure management platform for DevHub Inc. — featuring deployment monitoring, service orchestration, and real-time system health dashboards.',
    tags: ['Cloud', 'DevOps', 'Dashboard', 'Go', 'Monitoring'],
    status: 'Production',
    featured: false,
    accentClass: 'from-cyan-700 to-sky-900',
    year: '2026',
    industry: 'Infrastructure',
    mockPreview: <DevcloudPreview />,
  },
  {
    id: 6,
    name: 'MaDeaf',
    url: 'https://madeaf.devhubinc.com',
    displayUrl: 'madeaf.devhubinc.com',
    category: 'Internal System',
    description: 'Internal automation system for managing digital service workflows, client delivery pipelines, and process automation across DevHub Inc. operations.',
    tags: ['Automation', 'Workflow', 'Node.js', 'PostgreSQL', 'Internal'],
    status: 'Production',
    featured: false,
    accentClass: 'from-rose-700 to-pink-900',
    year: '2026',
    industry: 'Automation',
    mockPreview: <MadeafPreview />,
  },
  {
    id: 7,
    name: 'Ahead Platform',
    url: 'https://ahead.devhubinc.com',
    displayUrl: 'ahead.devhubinc.com',
    category: 'Innovation Platform',
    description: 'Next-generation engineering platform for advanced digital product development, innovation tracking, and forward-looking solution delivery at DevHub Inc.',
    tags: ['Innovation', 'React', 'API', 'SaaS', 'Platform'],
    status: 'Production',
    featured: true,
    accentClass: 'from-red-900 to-rose-950',
    year: '2026',
    industry: 'Engineering',
    mockPreview: <AheadPreview />,
  },
];

const ALL_FILTER = 'All';
const CATEGORIES = [ALL_FILTER, 'SaaS Platform', 'Corporate Website', 'Brand Website', 'Enterprise Website', 'Infrastructure Dashboard', 'Internal System', 'Innovation Platform'];

const pageStats = [
  { icon: Globe, value: '7', label: 'Live Deployments' },
  { icon: TrendingUp, value: '5+', label: 'Industries' },
  { icon: CheckCircle, value: '100%', label: 'Production Ready' },
  { icon: Zap, value: '99.9%', label: 'Uptime SLA' },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const filtered = activeFilter === ALL_FILTER
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const closeModal = useCallback(() => setPreviewProject(null), []);

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />

      <AnimatePresence>
        {previewProject && (
          <PreviewModal project={previewProject} onClose={closeModal} key={previewProject.id} />
        )}
      </AnimatePresence>

      <main className="pt-20">

        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="py-24 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-background/60 to-background" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-devhub-maroon/5 blur-3xl pointer-events-none" />

          <div className="container-wide relative">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-3"
              >
                <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
                  Live Deployments
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground leading-tight">
                  Real Projects.<br />
                  <span className="text-gradient-maroon">Live on the Web.</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                  Every project below is a production deployment — live, maintained, and
                  serving real users. Hover any card for controls, or use{' '}
                  <span className="text-devhub-maroon-glow font-semibold">Full Preview</span>{' '}
                  to open it directly here.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/contact"
                    className="btn-primary px-7 py-3.5 rounded-xl text-sm font-bold text-white flex items-center gap-2 group"
                  >
                    <span className="relative z-10">Start Your Project</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a
                    href="#projects"
                    className="btn-outline-glow px-7 py-3.5 rounded-xl text-sm font-semibold text-foreground flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Browse Projects
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="lg:col-span-2 grid grid-cols-2 gap-4"
              >
                {pageStats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="card-elevated p-6 text-center hover:border-devhub-maroon/30 transition-colors"
                  >
                    <s.icon className="w-5 h-5 text-devhub-maroon-glow mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">{s.value}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">{s.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FILTER BAR ───────────────────────────────────────── */}
        <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-xl border-y border-border/30 py-3.5">
          <div className="container-wide">
            <div className="flex items-center gap-2.5 overflow-x-auto pb-0.5" style={{ scrollbarWidth: 'none' }}>
              <Filter className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`flex-shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    activeFilter === cat
                      ? 'bg-devhub-maroon text-white shadow-lg shadow-devhub-maroon/20'
                      : 'bg-muted/20 text-muted-foreground border border-border/30 hover:border-devhub-maroon/30 hover:text-foreground'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <div className="ml-auto flex-shrink-0 text-xs text-muted-foreground flex items-center gap-1.5 pl-4">
                <LayoutGrid className="w-3.5 h-3.5" />
                {filtered.length} project{filtered.length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>

        {/* ── PROJECTS GRID ────────────────────────────────────── */}
        <section id="projects" className="py-14">
          <div className="container-wide">
            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-24"
                >
                  <Globe className="w-14 h-14 text-muted-foreground/20 mx-auto mb-4" />
                  <p className="font-semibold text-foreground/70">No projects match this filter</p>
                  <button onClick={() => setActiveFilter(ALL_FILTER)} className="mt-3 text-sm text-devhub-maroon-glow hover:underline">
                    Show all →
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={activeFilter}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7"
                >
                  {filtered.map((project, i) => (
                    <LivePreviewCard
                      key={project.id}
                      project={project}
                      index={i}
                      onPreview={setPreviewProject}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ── PREVIEW BANNER ───────────────────────────────────── */}
        <section className="py-12 bg-devhub-navy relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center justify-between gap-6 p-7 rounded-2xl border border-devhub-maroon/20 bg-devhub-maroon/5"
            >
              <div className="flex items-center gap-5">
                <div className="p-3.5 rounded-xl bg-devhub-maroon/20 border border-devhub-maroon/30 flex-shrink-0">
                  <Monitor className="w-7 h-7 text-devhub-maroon-glow" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">
                    Each card is a real deployed project
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Hover for quick controls. Use{' '}
                    <strong className="text-devhub-maroon-glow">Full Preview</strong>{' '}
                    to open a modal view, or <strong>Visit Site</strong> to explore live.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPreviewProject(projects.find(p => p.featured) ?? projects[0])}
                className="btn-primary px-6 py-3 rounded-xl text-sm font-bold text-white flex items-center gap-2 flex-shrink-0"
              >
                <Eye className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Open a Preview</span>
              </button>
            </motion.div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────────── */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="container-wide relative text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-devhub-maroon/10 border border-devhub-maroon/20 text-xs font-bold text-devhub-maroon-glow mb-6">
                <Star className="w-3.5 h-3.5" />
                Ready to be featured?
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Your project deserves a{' '}
                <span className="text-gradient-maroon">spot here.</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From initial consult to live deployment — in weeks, not months.
                Let's build something you're proud to show off.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="btn-primary px-8 py-4 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 group"
                >
                  <span className="relative z-10">Request a Free Consultation</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="btn-outline-glow px-8 py-4 rounded-xl text-sm font-semibold text-foreground flex items-center justify-center gap-2"
                >
                  View Our Services
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
