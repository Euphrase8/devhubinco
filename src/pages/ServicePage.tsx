import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowLeft, CheckCircle, Clock, Code2, Globe, Server,
  Cloud, Database, Smartphone, Wrench, Zap, Shield, BarChart3,
  Users, Star, Play, DollarSign, ChevronRight
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionWrapper, { SectionHeader } from '@/components/ui/SectionWrapper';
import GlassCard from '@/components/ui/GlassCard';

const serviceData: Record<string, {
  slug: string;
  icon: any;
  title: string;
  subtitle: string;
  description: string;
  heroColor: string;
  overview: { title: string; text: string };
  useCases: string[];
  features: { icon: any; title: string; description: string }[];
  process: { step: number; title: string; duration: string; description: string }[];
  technologies: { name: string; category: string }[];
  pricing: { name: string; price: string; features: string[]; highlight?: boolean }[];
  relatedProjects: { title: string; industry: string; result: string }[];
}> = {
  'mobile': {
    slug: 'mobile',
    icon: Smartphone,
    title: 'Mobile Application Development',
    subtitle: 'iOS & Android — Powered by React Native',
    description: 'Native-quality cross-platform mobile apps built with React Native. From MVP to enterprise-scale, we deliver high-performance apps that feel at home on every device.',
    heroColor: 'from-red-600 to-devhub-maroon',
    overview: {
      title: 'Build Once, Run Everywhere — Without Sacrificing Quality',
      text: 'We use React Native for cross-platform mobile development, allowing us to ship to iOS and Android simultaneously while maintaining near-native performance. Combined with TypeScript for type safety and PostgreSQL-backed APIs for real-time data, our mobile apps are built to production standards from day one.',
    },
    useCases: ['E-commerce mobile storefronts', 'Field service and logistics apps', 'Customer loyalty and rewards platforms', 'Real-time tracking applications', 'Healthcare patient portals', 'Mobile banking and fintech'],
    features: [
      { icon: Zap, title: 'Near-Native Performance', description: 'Optimized render cycles and native modules where needed for 60fps-smooth UI.' },
      { icon: Globe, title: 'Cross-Platform Codebase', description: 'Single codebase for iOS and Android — 80% cost reduction vs native development.' },
      { icon: Shield, title: 'Secure by Default', description: 'JWT auth, encrypted local storage, and certificate pinning out of the box.' },
      { icon: Smartphone, title: 'Offline First', description: 'Apps remain functional without internet. Data syncs automatically when reconnected.' },
      { icon: BarChart3, title: 'Analytics Integration', description: 'Firebase, Mixpanel, or custom analytics built in to track user behavior.' },
      { icon: Play, title: 'Push Notifications', description: 'FCM and APNs integrated for rich push notifications and deep linking.' },
      { icon: Users, title: 'Multi-Role Support', description: 'Admin, manager and end-user roles with fine-grained permission systems.' },
      { icon: Star, title: 'App Store Ready', description: 'We handle all submission requirements, screenshots, and compliance checks.' },
    ],
    process: [
      { step: 1, title: 'Discovery & Scoping', duration: '3–5 days', description: 'We study your users, define features, and create interactive wireframes.' },
      { step: 2, title: 'UI/UX Design', duration: '5–7 days', description: 'High-fidelity Figma designs with full design system and component library.' },
      { step: 3, title: 'Development Sprints', duration: '4–12 weeks', description: 'Iterative development with weekly demos. You test as we build.' },
      { step: 4, title: 'QA & Device Testing', duration: '3–5 days', description: 'Tested on 15+ real devices. Performance profiled. Edge cases covered.' },
      { step: 5, title: 'Store Deployment', duration: '3–7 days', description: 'App Store and Google Play submission, review management, and post-launch monitoring.' },
    ],
    technologies: [
      { name: 'React Native', category: 'Framework' }, { name: 'TypeScript', category: 'Language' },
      { name: 'Expo', category: 'Tooling' }, { name: 'React Query', category: 'State' },
      { name: 'Go API', category: 'Backend' }, { name: 'PostgreSQL', category: 'Database' },
      { name: 'Firebase', category: 'Services' }, { name: 'Fastlane', category: 'CI/CD' },
    ],
    pricing: [
      { name: 'Starter', price: '$2,500', features: ['Up to 5 screens', 'iOS or Android', 'REST API integration', '1 revision round', '30-day support'] },
      { name: 'Professional', price: '$6,500', features: ['Up to 15 screens', 'iOS + Android', 'Custom backend API', 'Admin dashboard', 'Push notifications', '3 revision rounds', '60-day support'], highlight: true },
      { name: 'Enterprise', price: 'Custom', features: ['Unlimited screens', 'Multi-platform', 'Full backend system', 'Analytics & reporting', 'Offline support', 'Dedicated engineer', 'Priority support'] },
    ],
    relatedProjects: [
      { title: 'TanzaPay Mobile Wallet', industry: 'Fintech', result: '50,000+ downloads in 6 months' },
      { title: 'LogiTrack Delivery App', industry: 'Logistics', result: '3x delivery efficiency improvement' },
      { title: 'MedBook Patient Portal', industry: 'Healthcare', result: '12,000 active monthly users' },
    ],
  },
  'web': {
    slug: 'web',
    icon: Globe,
    title: 'Website & Web Development',
    subtitle: 'React · Next.js · Laravel',
    description: 'High-performance, SEO-optimized web applications and corporate websites. Responsive designs built with modern frameworks that convert visitors into customers.',
    heroColor: 'from-devhub-maroon to-red-700',
    overview: {
      title: 'Websites That Rank, Convert, and Scale',
      text: 'We build with React and Next.js for maximum SEO performance and server-side rendering. Laravel powers complex content-driven systems. Every site we deploy scores 90+ on Core Web Vitals and is fully responsive from day one.',
    },
    useCases: ['Corporate websites and landing pages', 'E-commerce platforms', 'SaaS web applications', 'Content management systems', 'Booking and reservation systems', 'Customer portals and intranets'],
    features: [
      { icon: Zap, title: 'Core Web Vitals Optimized', description: 'Consistent 90+ Lighthouse scores through image optimization, code splitting, and caching.' },
      { icon: Globe, title: 'SEO-First Architecture', description: 'Server-side rendering, structured data, and semantic HTML for dominant search rankings.' },
      { icon: Shield, title: 'Security Hardened', description: 'CSP headers, CSRF protection, XSS prevention, and SSL enforcement.' },
      { icon: BarChart3, title: 'Conversion Focused', description: 'Every layout decision backed by conversion rate optimization principles.' },
      { icon: Code2, title: 'Headless CMS Ready', description: 'Integrate with Sanity, Strapi, or WordPress as a headless CMS with ease.' },
      { icon: Users, title: 'Multi-Language Support', description: 'Full i18n implementation for Swahili, English, French, and more.' },
      { icon: Star, title: 'Progressive Web App', description: 'PWA capabilities for offline access and app-like mobile experience.' },
      { icon: Play, title: 'Analytics & Heatmaps', description: 'Google Analytics 4, Tag Manager, and Hotjar integration.' },
    ],
    process: [
      { step: 1, title: 'Discovery', duration: '2–3 days', description: 'Goal definition, competitor analysis, and sitemap architecture.' },
      { step: 2, title: 'Design', duration: '4–6 days', description: 'Custom UI design in Figma with style guide and responsive layouts.' },
      { step: 3, title: 'Development', duration: '2–8 weeks', description: 'Clean, component-based React/Next.js codebase with CMS integration.' },
      { step: 4, title: 'SEO & Performance', duration: '2–3 days', description: 'Meta optimization, schema markup, sitemap, and performance testing.' },
      { step: 5, title: 'Launch', duration: '1–2 days', description: 'Deployment to production with Cloudflare, monitoring setup, and handover.' },
    ],
    technologies: [
      { name: 'React', category: 'Framework' }, { name: 'Next.js', category: 'Framework' },
      { name: 'TypeScript', category: 'Language' }, { name: 'Laravel', category: 'Backend' },
      { name: 'PostgreSQL', category: 'Database' }, { name: 'Cloudflare', category: 'CDN' },
      { name: 'Nginx', category: 'Server' }, { name: 'Docker', category: 'Deploy' },
    ],
    pricing: [
      { name: 'Starter', price: '$800', features: ['Up to 5 pages', 'Mobile responsive', 'Contact form', 'SEO basics', '1 revision round', '14-day support'] },
      { name: 'Professional', price: '$2,400', features: ['Up to 15 pages', 'CMS integration', 'Custom design', 'Analytics setup', 'SEO optimization', '3 revision rounds', '30-day support'], highlight: true },
      { name: 'Enterprise', price: 'Custom', features: ['Unlimited pages', 'E-commerce', 'Custom backend', 'Multi-language', 'A/B testing', 'Priority support', 'Monthly retainer'] },
    ],
    relatedProjects: [
      { title: 'ZanzibarEats Restaurant Hub', industry: 'Food & Hospitality', result: '3x organic traffic increase in 60 days' },
      { title: 'SafariConnect Tour Platform', industry: 'Tourism', result: '45% booking conversion rate' },
      { title: 'AgroTech Tanzania', industry: 'Agriculture', result: '12,000 monthly active users' },
    ],
  },
  'systems': {
    slug: 'systems',
    icon: Server,
    title: 'System Development',
    subtitle: 'Go · Node.js · PostgreSQL',
    description: 'Enterprise-grade custom software systems and APIs. Scalable backend architectures for mission-critical operations.',
    heroColor: 'from-red-800 to-devhub-maroon',
    overview: {
      title: 'Enterprise Systems Built for Africa\'s Scale',
      text: 'We design and build custom software systems that go beyond off-the-shelf solutions. Powered by Go for maximum performance, PostgreSQL for reliability, and battle-tested architecture patterns, our systems handle enterprise workloads with consistency.',
    },
    useCases: ['ERP and inventory management', 'Hospital management systems', 'School and learning management', 'Government service portals', 'Fleet and transport management', 'Financial management platforms'],
    features: [
      { icon: Zap, title: 'High-Throughput APIs', description: 'Go-powered REST/GraphQL APIs handling 10,000+ req/s on modest hardware.' },
      { icon: Shield, title: 'Role-Based Access Control', description: 'Fine-grained RBAC with audit trails and compliance-ready logging.' },
      { icon: BarChart3, title: 'Advanced Reporting', description: 'Custom dashboards and exportable reports (PDF, Excel) for business intelligence.' },
      { icon: Database, title: 'Complex Data Modeling', description: 'Multi-tenant architecture with proper schema design and query optimization.' },
      { icon: Globe, title: 'Third-Party Integrations', description: 'M-Pesa, Airtel Money, NIDA, ZRA, and custom ERP connectors.' },
      { icon: Clock, title: 'Background Processing', description: 'Queue-based job processing for email, SMS, reports, and scheduled tasks.' },
      { icon: Users, title: 'Multi-Tenant Architecture', description: 'Serve multiple organizations from a single, isolated deployment.' },
      { icon: Zap, title: 'WebSocket Support', description: 'Real-time features for notifications, live updates, and collaborative workflows.' },
    ],
    process: [
      { step: 1, title: 'Requirements Analysis', duration: '1–2 weeks', description: 'Deep analysis of business processes, data flows, and integration requirements.' },
      { step: 2, title: 'Architecture Design', duration: '3–5 days', description: 'System architecture, database schema, and API contract specification.' },
      { step: 3, title: 'Core Development', duration: '6–20 weeks', description: 'Modular development with unit tests and integration testing throughout.' },
      { step: 4, title: 'UAT & Training', duration: '1–2 weeks', description: 'User acceptance testing with key stakeholders and system administrator training.' },
      { step: 5, title: 'Deployment & Handover', duration: '3–5 days', description: 'Production deployment, monitoring setup, and full documentation handover.' },
    ],
    technologies: [
      { name: 'Go', category: 'Language' }, { name: 'Node.js', category: 'Runtime' },
      { name: 'PostgreSQL', category: 'Database' }, { name: 'Redis', category: 'Cache' },
      { name: 'Docker', category: 'Deploy' }, { name: 'Nginx', category: 'Proxy' },
      { name: 'RabbitMQ', category: 'Queue' }, { name: 'React', category: 'Frontend' },
    ],
    pricing: [
      { name: 'Module', price: '$3,000', features: ['Single system module', 'REST API', 'Basic dashboard', 'PostgreSQL database', '60-day support'] },
      { name: 'Full System', price: '$9,500', features: ['Complete system solution', 'Multi-module', 'Admin + user dashboards', 'Role-based access', 'Reporting suite', '90-day support'], highlight: true },
      { name: 'Enterprise', price: 'Custom', features: ['Multi-tenant platform', 'Unlimited modules', 'Third-party integrations', 'Custom reporting', 'SLA agreement', 'Dedicated engineer'] },
    ],
    relatedProjects: [
      { title: 'MedTrack Hospital System', industry: 'Healthcare', result: '3 hospitals onboarded, 500 daily users' },
      { title: 'EduPortal LMS', industry: 'Education', result: '200+ teachers, 5,000+ students' },
      { title: 'InvenPro Warehouse ERP', industry: 'Logistics', result: '98% inventory accuracy achieved' },
    ],
  },
  'hosting': {
    slug: 'hosting',
    icon: Cloud,
    title: 'Hosting & Infrastructure',
    subtitle: 'Docker · Nginx · Linux VPS',
    description: 'Production-grade VPS hosting with robust CI/CD pipelines, 24/7 monitoring, and 99.9% uptime SLA. We manage your infrastructure so you can focus on your product.',
    heroColor: 'from-devhub-maroon to-red-600',
    overview: {
      title: 'Battle-Tested Infrastructure at Every Scale',
      text: 'We configure and manage Linux VPS environments optimized for your specific application stack. From a single containerized app to multi-service microservice architectures, our infrastructure is designed for reliability, security, and cost efficiency.',
    },
    useCases: ['Web application hosting', 'API server deployment', 'Database hosting and management', 'CI/CD pipeline setup', 'SSL certificate management', 'Disaster recovery setup'],
    features: [
      { icon: Shield, title: '24/7 Monitoring', description: 'Uptime monitoring, error alerting, and automatic restart on failures.' },
      { icon: Zap, title: 'Automated Deployments', description: 'GitHub Actions CI/CD pipeline for zero-downtime deployments.' },
      { icon: Globe, title: 'CDN Integration', description: 'Cloudflare integration for global asset delivery and DDoS protection.' },
      { icon: Database, title: 'Automated Backups', description: 'Daily encrypted backups with 30-day retention and one-click restore.' },
      { icon: Shield, title: 'SSL/TLS Management', description: 'Let\'s Encrypt certificates with automatic renewal.' },
      { icon: BarChart3, title: 'Resource Monitoring', description: 'CPU, memory, disk, and network dashboards via Grafana + Prometheus.' },
      { icon: Code2, title: 'Container Orchestration', description: 'Docker Compose and Docker Swarm for multi-service deployments.' },
      { icon: Zap, title: 'Nginx Optimization', description: 'Gzip, caching headers, HTTP/2, and rate limiting configured.' },
    ],
    process: [
      { step: 1, title: 'Server Provisioning', duration: '1 day', description: 'VPS setup, OS hardening, firewall configuration, and user management.' },
      { step: 2, title: 'Docker Setup', duration: '1 day', description: 'Containerize your application, configure Docker Compose services.' },
      { step: 3, title: 'Nginx & SSL', duration: '1 day', description: 'Reverse proxy configuration, SSL certificate, security headers.' },
      { step: 4, title: 'CI/CD Pipeline', duration: '1–2 days', description: 'GitHub Actions workflow for automated testing and deployment.' },
      { step: 5, title: 'Monitoring & Alerts', duration: '1 day', description: 'Uptime monitoring, error alerting, and performance dashboards.' },
    ],
    technologies: [
      { name: 'Ubuntu 24.04', category: 'OS' }, { name: 'Docker', category: 'Container' },
      { name: 'Nginx', category: 'Proxy' }, { name: 'Certbot', category: 'SSL' },
      { name: 'GitHub Actions', category: 'CI/CD' }, { name: 'Cloudflare', category: 'CDN' },
      { name: 'PostgreSQL', category: 'Database' }, { name: 'Redis', category: 'Cache' },
    ],
    pricing: [
      { name: 'Launch', price: '$400', features: ['Single VPS setup', 'Docker deployment', 'SSL certificate', 'Basic monitoring', '14-day support'] },
      { name: 'Growth', price: '$800', features: ['VPS setup + optimization', 'CI/CD pipeline', 'Cloudflare setup', '24/7 monitoring', 'Daily backups', '30-day support'], highlight: true },
      { name: 'Managed', price: '$250/mo', features: ['Full infrastructure management', 'Unlimited deployments', 'Priority incident response', 'Monthly reporting', 'Security updates', 'SLA 99.9%'] },
    ],
    relatedProjects: [
      { title: 'E-commerce Platform Migration', industry: 'Retail', result: '99.98% uptime over 12 months' },
      { title: 'HealthPortal API Infrastructure', industry: 'Healthcare', result: 'Scaled from 100 to 50,000 users' },
      { title: 'Multi-Region CDN Setup', industry: 'Media', result: '70% load time reduction globally' },
    ],
  },
  'database': {
    slug: 'database',
    icon: Database,
    title: 'Database Solutions',
    subtitle: 'PostgreSQL · MongoDB · Redis',
    description: 'Professional database design, optimization, diagnostics, and migration services. Performance tuning and reliability engineering for mission-critical data systems.',
    heroColor: 'from-red-700 to-devhub-maroon',
    overview: {
      title: 'Your Data, Optimized and Secured',
      text: 'Poorly designed databases are the silent killer of application performance. We design schemas for scale, index for speed, and configure replication for reliability. Whether you need a fresh database architecture or help diagnosing a slow existing system, we have you covered.',
    },
    useCases: ['Database architecture for new applications', 'Query optimization and performance tuning', 'Database migration between systems', 'Replication and high availability setup', 'Backup and disaster recovery planning', 'Read replica configuration'],
    features: [
      { icon: Zap, title: 'Query Optimization', description: 'Analyze slow query logs and optimize indexes for sub-millisecond query times.' },
      { icon: Shield, title: 'Security Hardening', description: 'Role-based access, connection encryption, and audit logging.' },
      { icon: Database, title: 'Schema Design', description: 'Normalization, partitioning strategies, and future-proof data models.' },
      { icon: BarChart3, title: 'Performance Monitoring', description: 'pg_stat_statements, slow query logging, and real-time dashboards.' },
      { icon: Globe, title: 'Read Replicas', description: 'Horizontal read scaling with automatic failover.' },
      { icon: Clock, title: 'Automated Backups', description: 'Point-in-time recovery with WAL archiving and S3 storage.' },
      { icon: Code2, title: 'Data Migrations', description: 'Zero-downtime migrations between PostgreSQL, MySQL, and MongoDB.' },
      { icon: Zap, title: 'Connection Pooling', description: 'PgBouncer configuration for efficient connection management.' },
    ],
    process: [
      { step: 1, title: 'Audit & Diagnosis', duration: '1–2 days', description: 'Full audit of existing schema, indexes, query patterns, and configuration.' },
      { step: 2, title: 'Optimization Plan', duration: '1–2 days', description: 'Prioritized list of improvements with expected performance gains.' },
      { step: 3, title: 'Implementation', duration: '1–2 weeks', description: 'Apply optimizations with before/after benchmarking.' },
      { step: 4, title: 'Testing & Validation', duration: '2–3 days', description: 'Load testing to validate improvements under production conditions.' },
      { step: 5, title: 'Documentation', duration: '1 day', description: 'Full runbook for ongoing maintenance and monitoring.' },
    ],
    technologies: [
      { name: 'PostgreSQL', category: 'RDBMS' }, { name: 'MongoDB', category: 'NoSQL' },
      { name: 'Redis', category: 'Cache' }, { name: 'PgBouncer', category: 'Pool' },
      { name: 'Prometheus', category: 'Monitor' }, { name: 'Grafana', category: 'Dashboard' },
      { name: 'S3/Backblaze', category: 'Backup' }, { name: 'Docker', category: 'Deploy' },
    ],
    pricing: [
      { name: 'Audit', price: '$350', features: ['Full database audit', 'Performance report', 'Index analysis', 'Recommendations list', '14-day follow-up support'] },
      { name: 'Optimization', price: '$950', features: ['Full audit', 'Query optimization', 'Index rebuilding', 'Connection pooling', 'Monitoring setup', '30-day support'], highlight: true },
      { name: 'Full Migration', price: 'Custom', features: ['Zero-downtime migration', 'Schema redesign', 'Data validation', 'Rollback plan', 'Post-migration support'] },
    ],
    relatedProjects: [
      { title: 'FinTech Platform Optimization', industry: 'Finance', result: 'Query time from 4.2s to 42ms' },
      { title: 'E-commerce Database Migration', industry: 'Retail', result: 'MySQL → PostgreSQL, zero downtime' },
      { title: 'Hospital Data Warehouse', industry: 'Healthcare', result: '5 years of data migrated safely' },
    ],
  },
  'api': {
    slug: 'api',
    icon: Code2,
    title: 'API Development & Integration',
    subtitle: 'REST · GraphQL · Webhooks',
    description: 'Custom RESTful and GraphQL APIs with third-party system integrations. Scalable, documented, and secure backend services for modern applications.',
    heroColor: 'from-devhub-maroon to-red-800',
    overview: {
      title: 'APIs That Power Your Business Ecosystem',
      text: 'Every modern application runs on APIs. We design and build APIs that are fast, secure, and developer-friendly — complete with OpenAPI documentation, versioning strategy, and rate limiting. Whether integrating M-Pesa payments or building the backbone of your SaaS, our APIs are built to last.',
    },
    useCases: ['Payment gateway integration (M-Pesa, Airtel, Stripe)', 'Third-party ERP and CRM connectors', 'Mobile app backend APIs', 'Webhook systems for real-time events', 'GraphQL APIs for complex data requirements', 'Government API integrations (NIDA, ZRA, BRELA)'],
    features: [
      { icon: Code2, title: 'RESTful Design', description: 'Clean, versioned REST APIs following OpenAPI 3.0 specification.' },
      { icon: Zap, title: 'GraphQL Support', description: 'Flexible GraphQL APIs for complex, nested data relationships.' },
      { icon: Shield, title: 'JWT Authentication', description: 'Stateless auth with refresh tokens, RBAC, and rate limiting.' },
      { icon: Globe, title: 'Webhook Systems', description: 'Reliable event-driven webhook delivery with retry logic and signing.' },
      { icon: Database, title: 'API Documentation', description: 'Auto-generated Swagger/OpenAPI docs with interactive playground.' },
      { icon: BarChart3, title: 'Usage Analytics', description: 'Per-endpoint metrics, latency tracking, and error rate monitoring.' },
      { icon: Users, title: 'API Key Management', description: 'Multi-tenant API key system with scopes and usage quotas.' },
      { icon: Clock, title: 'Background Jobs', description: 'Async processing for reports, emails, and long-running operations.' },
    ],
    process: [
      { step: 1, title: 'API Design', duration: '2–3 days', description: 'Define endpoints, request/response schemas, and authentication flow.' },
      { step: 2, title: 'Contract First', duration: '1 day', description: 'OpenAPI spec written before code — enables parallel frontend development.' },
      { step: 3, title: 'Development', duration: '2–8 weeks', description: 'Go or Node.js implementation with unit and integration tests.' },
      { step: 4, title: 'Integration Testing', duration: '2–3 days', description: 'End-to-end testing with all consuming clients and partner services.' },
      { step: 5, title: 'Documentation & Launch', duration: '2–3 days', description: 'Full API documentation, versioning strategy, and production deployment.' },
    ],
    technologies: [
      { name: 'Go', category: 'Language' }, { name: 'Node.js', category: 'Runtime' },
      { name: 'GraphQL', category: 'Protocol' }, { name: 'OpenAPI 3.0', category: 'Spec' },
      { name: 'PostgreSQL', category: 'Database' }, { name: 'Redis', category: 'Cache' },
      { name: 'M-Pesa API', category: 'Payment' }, { name: 'Stripe', category: 'Payment' },
    ],
    pricing: [
      { name: 'Starter API', price: '$1,200', features: ['Up to 10 endpoints', 'JWT authentication', 'Basic rate limiting', 'OpenAPI docs', '30-day support'] },
      { name: 'Full API', price: '$3,500', features: ['Unlimited endpoints', 'GraphQL + REST', 'Full auth system', 'Webhook support', 'API docs & playground', '60-day support'], highlight: true },
      { name: 'Integration', price: 'Custom', features: ['Third-party integrations', 'Payment gateways', 'Government APIs', 'Custom data pipelines', 'Ongoing support'] },
    ],
    relatedProjects: [
      { title: 'M-Pesa Integration Platform', industry: 'Fintech', result: '$500K+ transactions processed monthly' },
      { title: 'Multi-Vendor Marketplace API', industry: 'E-commerce', result: '200+ API clients, 99.95% uptime' },
      { title: 'Government Services API Gateway', industry: 'Public Sector', result: '5 departments integrated' },
    ],
  },
};

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  if (!slug || !serviceData[slug]) return <Navigate to="/services" replace />;

  const service = serviceData[slug];
  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-devhub-navy via-devhub-navy to-background" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className={`absolute inset-0 bg-gradient-to-r ${service.heroColor} opacity-5`} />
          <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-devhub-maroon/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative container-wide py-20">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
              <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" /> All Services
              </Link>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-devhub-maroon/20 border border-devhub-maroon/40">
                  <Icon className="w-8 h-8 text-devhub-maroon-glow" />
                </div>
                <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest">
                  {service.subtitle}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
                {service.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary px-8 py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 group">
                  <span className="relative z-10">Start a Project</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/contact" className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center justify-center">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Overview */}
        <SectionWrapper pattern="dots">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">Overview</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{service.overview.title}</h2>
              <p className="text-muted-foreground leading-relaxed text-[15px] mb-8">{service.overview.text}</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="card-elevated p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-devhub-maroon-glow" />
                  Common Use Cases
                </h3>
                <ul className="space-y-3">
                  {service.useCases.map((uc, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-devhub-maroon/60 mt-0.5 flex-shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </SectionWrapper>

        {/* Features Grid */}
        <SectionWrapper navy pattern="grid">
          <SectionHeader eyebrow="Features" title={<>What's <span className="text-gradient-maroon">Included</span></>} subtitle="Every engagement includes these core capabilities — no add-on fees for essentials." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.features.map((f, i) => (
              <GlassCard key={i} delay={i * 0.05} hover className="p-6 group">
                <div className="p-2.5 rounded-xl bg-devhub-maroon/15 border border-devhub-maroon/20 w-fit mb-4 group-hover:bg-devhub-maroon/25 transition-colors">
                  <f.icon className="w-5 h-5 text-devhub-maroon-glow" />
                </div>
                <h3 className="font-bold text-foreground mb-2 text-sm">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
              </GlassCard>
            ))}
          </div>
        </SectionWrapper>

        {/* Process Timeline */}
        <SectionWrapper pattern="dots">
          <SectionHeader eyebrow="Process" title={<>How We <span className="text-gradient-maroon">Work</span></>} subtitle="A transparent, milestone-driven process with you in the loop at every stage." />
          <div className="relative">
            <div className="absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-devhub-maroon/50 to-transparent hidden lg:block" />
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {service.process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="w-16 h-16 rounded-2xl bg-devhub-maroon/20 border-2 border-devhub-maroon/40 flex items-center justify-center mb-4 font-mono font-bold text-devhub-maroon-glow text-lg">
                    {String(step.step).padStart(2, '0')}
                  </div>
                  <div className="text-xs font-bold text-devhub-maroon uppercase tracking-wider mb-1">{step.duration}</div>
                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* Tech Stack */}
        <SectionWrapper navy>
          <SectionHeader eyebrow="Technology" title={<>Our <span className="text-gradient-maroon">Tech Stack</span></>} subtitle="Battle-tested technologies chosen for performance and long-term maintainability." />
          <div className="flex flex-wrap justify-center gap-3">
            {service.technologies.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="px-5 py-3 rounded-xl bg-devhub-navy/80 border border-border/30 hover:border-devhub-maroon/40 transition-colors group"
              >
                <p className="text-sm font-bold text-foreground group-hover:text-devhub-maroon-glow transition-colors">{tech.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{tech.category}</p>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* Portfolio */}
        <SectionWrapper pattern="dots">
          <SectionHeader eyebrow="Case Studies" title={<>Results We've <span className="text-gradient-maroon">Delivered</span></>} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.relatedProjects.map((project, i) => (
              <GlassCard key={i} delay={i * 0.1} hover className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-devhub-maroon-glow bg-devhub-maroon/10 px-2.5 py-1 rounded-full border border-devhub-maroon/20">
                    {project.industry}
                  </span>
                </div>
                <h3 className="font-bold text-foreground mb-3">{project.title}</h3>
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400/30" />
                  <span className="text-muted-foreground">{project.result}</span>
                </div>
              </GlassCard>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-devhub-maroon-glow hover:text-foreground transition-colors">
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </SectionWrapper>

        {/* Pricing */}
        <SectionWrapper navy pattern="grid">
          <SectionHeader eyebrow="Pricing" title={<>Transparent <span className="text-gradient-maroon">Pricing</span></>} subtitle="No hidden fees. Fixed-price projects with clear deliverables." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.pricing.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl p-8 border ${plan.highlight ? 'border-devhub-maroon/60 bg-devhub-maroon/5 shadow-[0_0_40px_hsl(var(--devhub-maroon)/0.15)]' : 'border-border/30 bg-card/50'}`}
              >
                {plan.highlight && (
                  <div className="text-[10px] font-bold text-devhub-maroon-glow uppercase tracking-widest mb-4 bg-devhub-maroon/10 border border-devhub-maroon/20 rounded-full px-3 py-1 w-fit">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                <div className="text-3xl font-bold text-devhub-maroon-glow mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-devhub-maroon-glow flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${plan.highlight ? 'btn-primary text-white' : 'border border-border/50 text-foreground hover:border-devhub-maroon/40'}`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            All prices in USD. Payment plans available for larger projects. <Link to="/contact" className="text-devhub-maroon-glow hover:underline">Contact us</Link> for a custom quote.
          </p>
        </SectionWrapper>

        {/* Final CTA */}
        <SectionWrapper>
          <div className="text-center max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Build with <span className="text-gradient-maroon">DevHub</span>?
              </h2>
              <p className="text-muted-foreground mb-8">Let's discuss your project. Free consultation, no obligation.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary px-8 py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 group">
                  <span className="relative z-10">Request a Service</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center justify-center">
                  View All Services
                </Link>
              </div>
            </motion.div>
          </div>
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}
