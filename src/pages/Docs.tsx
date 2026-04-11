import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, BookOpen, Rocket, Settings, Code2, HelpCircle,
  ChevronRight, ChevronDown, ExternalLink, ArrowRight,
  FileText, Zap, Shield, Globe
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CodeBlock from '@/components/ui/CodeBlock';

const docsSections = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    icon: Rocket,
    articles: [
      { slug: 'introduction', title: 'Introduction to DevHub Services' },
      { slug: 'onboarding', title: 'Client Onboarding Process' },
      { slug: 'request-workflow', title: 'How Service Requests Work' },
      { slug: 'project-portal', title: 'Using the Client Portal' },
    ],
  },
  {
    id: 'services',
    label: 'Our Services',
    icon: Code2,
    articles: [
      { slug: 'mobile-development', title: 'Mobile Application Development' },
      { slug: 'web-development', title: 'Website & Web App Development' },
      { slug: 'system-development', title: 'Custom System Development' },
      { slug: 'hosting', title: 'Hosting & Infrastructure' },
      { slug: 'database', title: 'Database Solutions' },
      { slug: 'api-integration', title: 'API Development & Integration' },
    ],
  },
  {
    id: 'technical',
    label: 'Technical Standards',
    icon: Settings,
    articles: [
      { slug: 'tech-stack', title: 'Our Technology Stack' },
      { slug: 'code-quality', title: 'Code Quality Standards' },
      { slug: 'deployment', title: 'Deployment Process' },
      { slug: 'security', title: 'Security Practices' },
    ],
  },
  {
    id: 'support',
    label: 'Support & Policies',
    icon: HelpCircle,
    articles: [
      { slug: 'sla', title: 'Service Level Agreement (SLA)' },
      { slug: 'communication', title: 'Communication Channels' },
      { slug: 'billing', title: 'Billing & Payments' },
      { slug: 'revisions', title: 'Revision Policy' },
    ],
  },
];

const articleContent: Record<string, {
  title: string;
  description: string;
  content: { type: string; text?: string; items?: string[]; language?: string }[];
}> = {
  'introduction': {
    title: 'Introduction to DevHub Inc.',
    description: 'Welcome to DevHub Inc. — Africa\'s leading full-stack engineering company.',
    content: [
      { type: 'paragraph', text: 'DevHub Inc. is a full-stack, mobile-first engineering company based in Dar es Salaam, Tanzania. We design, build, and deploy production-ready systems for businesses across Africa and globally.' },
      { type: 'heading', text: 'What We Build' },
      { type: 'list', items: ['Mobile applications (iOS & Android via React Native)', 'Web applications and corporate websites', 'Custom enterprise software and APIs', 'VPS hosting and cloud infrastructure', 'Database systems and API integrations'] },
      { type: 'heading', text: 'Our Philosophy' },
      { type: 'paragraph', text: 'We believe every business deserves enterprise-grade software. Our systems are built to scale, secured from day one, and maintained with production discipline regardless of project size.' },
    ],
  },
  'onboarding': {
    title: 'Client Onboarding Process',
    description: 'How to get started with DevHub Inc. from first contact to project kickoff.',
    content: [
      { type: 'paragraph', text: 'Our onboarding process is designed to get projects started quickly while ensuring complete alignment on scope, timeline, and expectations.' },
      { type: 'heading', text: 'Step 1: Initial Consultation' },
      { type: 'paragraph', text: 'Book a free 30-minute consultation via our Contact page or WhatsApp. We discuss your project requirements, timeline, and budget range.' },
      { type: 'heading', text: 'Step 2: Proposal & Agreement' },
      { type: 'paragraph', text: 'Within 48 hours we send a detailed proposal covering scope, timeline, tech stack, and pricing. Once agreed, we sign a service agreement.' },
      { type: 'heading', text: 'Step 3: Portal Access & Kickoff' },
      { type: 'paragraph', text: 'You get access to the DevHub client portal where you can track project progress, exchange files, and communicate with your engineer.' },
      { type: 'heading', text: 'Step 4: Development Sprints' },
      { type: 'paragraph', text: 'All projects run in 1-2 week sprints with regular demos. You are always informed of progress.' },
    ],
  },
  'request-workflow': {
    title: 'How Service Requests Work',
    description: 'Understanding the lifecycle of a service request at DevHub Inc.',
    content: [
      { type: 'paragraph', text: 'Every engagement starts as a service request. Here\'s how requests move through our system:' },
      { type: 'heading', text: 'Request States' },
      { type: 'list', items: ['Submitted — Your request has been received', 'Under Review — Our team is evaluating scope and assigning an engineer', 'In Progress — Active development has begun', 'Review — Deliverable sent for your review', 'Completed — Project signed off and delivered', 'On Hold — Waiting for client input or additional information'] },
      { type: 'heading', text: 'Using the Client Portal' },
      { type: 'paragraph', text: 'All communication, file sharing, and progress tracking happens in the Client Portal. Log in at any time to check current status or send a message to your engineer.' },
    ],
  },
  'tech-stack': {
    title: 'Our Technology Stack',
    description: 'The battle-tested frameworks and tools DevHub uses across all projects.',
    content: [
      { type: 'paragraph', text: 'We maintain a curated technology stack chosen for production reliability, developer productivity, and long-term maintainability.' },
      { type: 'heading', text: 'Frontend' },
      { type: 'list', items: ['React 18 — Web applications', 'React Native — Mobile applications', 'Next.js — SEO-critical websites', 'TypeScript — All projects (non-negotiable)', 'Framer Motion — Animations'] },
      { type: 'heading', text: 'Backend' },
      { type: 'list', items: ['Go (Golang) — High-performance APIs', 'Node.js / Express — Rapid API development', 'Laravel (PHP) — Content-heavy systems', 'PostgreSQL — Primary database', 'Redis — Caching and sessions', 'MongoDB — Document-based data'] },
      { type: 'heading', text: 'Infrastructure' },
      { type: 'list', items: ['Docker & Docker Compose — Containerization', 'Nginx — Reverse proxy & TLS termination', 'Linux VPS (Ubuntu) — Primary deployment target', 'GitHub Actions — CI/CD', 'Cloudflare — DNS, DDoS protection, CDN'] },
      { type: 'heading', text: 'Example: Docker Compose Setup' },
      { type: 'code', language: 'yaml', text: `version: '3.9'
services:
  api:
    build: .
    restart: unless-stopped
    env_file: .env
    networks: [internal]
    
  nginx:
    image: nginx:alpine
    ports: ["443:443", "80:80"]
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    networks: [internal]
    
networks:
  internal:` },
    ],
  },
};

export default function Docs() {
  const location = useLocation();
  const currentSlug = location.pathname.split('/').pop() || '';
  const [search, setSearch] = useState('');
  const [openSection, setOpenSection] = useState<string | null>('getting-started');

  const currentArticle = articleContent[currentSlug];
  const isRoot = location.pathname === '/docs';

  const filteredSections = docsSections.map(section => ({
    ...section,
    articles: section.articles.filter(a =>
      a.title.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(s => search === '' || s.articles.length > 0);

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 relative overflow-hidden border-b border-border/30">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy to-background" />
          <div className="absolute inset-0 bg-grid opacity-15" />
          <div className="container-wide relative">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">Documentation</span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                DevHub Inc. <span className="text-gradient-maroon">Knowledge Base</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mb-8">
                Everything you need to start, manage, and succeed with your DevHub project.
              </p>
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search documentation..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted/30 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-devhub-maroon/50 transition-colors"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <div className="container-wide py-12">
          <div className="flex gap-8">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0 hidden lg:block">
              <div className="sticky top-28 space-y-1">
                {filteredSections.map(section => (
                  <div key={section.id}>
                    <button
                      onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold text-foreground hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <section.icon className="w-4 h-4 text-devhub-maroon-glow" />
                        {section.label}
                      </div>
                      {openSection === section.id ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    {openSection === section.id && (
                      <div className="ml-6 mt-1 space-y-0.5 border-l border-border/30 pl-3">
                        {section.articles.map(article => (
                          <Link
                            key={article.slug}
                            to={`/docs/${section.id}/${article.slug}`}
                            className={`block py-2 px-2 text-sm rounded-md transition-colors ${
                              currentSlug === article.slug
                                ? 'text-devhub-maroon-glow bg-devhub-maroon/10'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
                            }`}
                          >
                            {article.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </aside>

            {/* Content Area */}
            <main className="flex-1 min-w-0">
              {isRoot || !currentArticle ? (
                /* Docs Home */
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to the Docs</h2>
                  <p className="text-muted-foreground mb-10">Choose a section below to get started.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {docsSections.map((section, i) => (
                      <motion.div
                        key={section.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Link
                          to={`/docs/${section.id}/${section.articles[0].slug}`}
                          className="block card-elevated p-6 hover:border-devhub-maroon/30 hover:-translate-y-1 transition-all duration-300 group"
                        >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="p-2.5 rounded-xl bg-devhub-maroon/15 border border-devhub-maroon/20">
                              <section.icon className="w-5 h-5 text-devhub-maroon-glow" />
                            </div>
                            <h3 className="font-bold text-foreground group-hover:text-devhub-maroon-glow transition-colors">
                              {section.label}
                            </h3>
                          </div>
                          <ul className="space-y-1.5">
                            {section.articles.slice(0, 3).map(a => (
                              <li key={a.slug} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <ChevronRight className="w-3 h-3 text-devhub-maroon/60" />
                                {a.title}
                              </li>
                            ))}
                            {section.articles.length > 3 && (
                              <li className="text-xs text-devhub-maroon-glow pl-5">+{section.articles.length - 3} more</li>
                            )}
                          </ul>
                          <div className="flex items-center gap-1 text-xs text-devhub-maroon-glow mt-4 font-semibold">
                            Browse section <ArrowRight className="w-3 h-3" />
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                /* Article Content */
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-foreground mb-2">{currentArticle.title}</h1>
                    <p className="text-muted-foreground">{currentArticle.description}</p>
                  </div>
                  <div className="space-y-5">
                    {currentArticle.content.map((block, i) => {
                      if (block.type === 'heading') return (
                        <h2 key={i} className="text-xl font-bold text-foreground mt-8 mb-3">{block.text}</h2>
                      );
                      if (block.type === 'paragraph') return (
                        <p key={i} className="text-muted-foreground leading-relaxed text-[15px]">{block.text}</p>
                      );
                      if (block.type === 'code') return (
                        <CodeBlock key={i} code={block.text || ''} language={block.language} showLineNumbers />
                      );
                      if (block.type === 'list') return (
                        <ul key={i} className="space-y-2.5">
                          {block.items?.map((item, j) => (
                            <li key={j} className="flex items-start gap-3 text-[15px] text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-devhub-maroon-glow mt-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      );
                      return null;
                    })}
                  </div>
                  <div className="mt-12 pt-8 border-t border-border/30 flex items-center justify-between">
                    <Link to="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                      ← Back to Docs
                    </Link>
                    <Link to="/contact" className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold text-white">
                      Need Help? Contact Us
                    </Link>
                  </div>
                </motion.div>
              )}
            </main>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
