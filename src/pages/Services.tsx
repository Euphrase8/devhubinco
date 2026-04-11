import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  ArrowRight, Smartphone, Globe, Server, Cloud, Database, Code2,
  CheckCircle, Zap, Shield, BarChart3, Users
} from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    slug: 'mobile',
    title: 'Mobile Application Development',
    description: 'Native and cross-platform mobile experiences using React Native. Full-stack integration with seamless Android and iOS deployment pipelines.',
    features: ['React Native cross-platform development', 'Native Android & iOS optimization', 'Real-time WebSocket features', 'Push notifications & deep linking', 'App store submission & management'],
    technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    href: '/services/mobile',
  },
  {
    icon: Globe,
    slug: 'web',
    title: 'Website & Web Development',
    description: 'High-performance, SEO-optimized web applications. Responsive designs that convert visitors into customers with 90+ Core Web Vitals scores.',
    features: ['React & Next.js applications', 'SEO optimization (90+ Lighthouse)', 'CMS integration (Sanity, Strapi)', 'E-commerce platforms', 'Progressive Web Apps'],
    technologies: ['React', 'Next.js', 'Laravel', 'TypeScript'],
    href: '/services/web',
  },
  {
    icon: Server,
    slug: 'systems',
    title: 'System Development',
    description: 'Enterprise-grade custom systems and APIs. Scalable backend architectures powered by Go and Node.js for mission-critical operations.',
    features: ['Custom ERP & management systems', 'API design & development', 'Microservices architecture', 'Multi-tenant platforms', 'Third-party integrations (M-Pesa, NIDA)'],
    technologies: ['Go', 'Node.js', 'PostgreSQL', 'MongoDB'],
    href: '/services/systems',
  },
  {
    icon: Cloud,
    slug: 'hosting',
    title: 'Hosting & Infrastructure',
    description: 'VPS-based hosting with robust deployment pipelines. Secure server configuration, monitoring, and 99.9% uptime SLA.',
    features: ['Docker containerization', 'CI/CD pipeline with GitHub Actions', 'SSL/TLS management', '24/7 uptime monitoring', 'Automated daily backups'],
    technologies: ['Docker', 'Nginx', 'Linux', 'Cloudflare'],
    href: '/services/hosting',
  },
  {
    icon: Database,
    slug: 'database',
    title: 'Database Solutions',
    description: 'Professional database design, optimization, and migration services. Query tuning that transforms slow systems into high-performance platforms.',
    features: ['Schema design & normalization', 'Query & index optimization', 'Zero-downtime migrations', 'Replication & high availability', 'Performance monitoring setup'],
    technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'PgBouncer'],
    href: '/services/database',
  },
  {
    icon: Code2,
    slug: 'api',
    title: 'API Development & Integration',
    description: 'Custom RESTful and GraphQL APIs with third-party system integrations. Secure, documented, and scalable backend services.',
    features: ['REST & GraphQL API design', 'Payment gateway integration', 'OpenAPI documentation', 'Webhook systems', 'Government API connectors'],
    technologies: ['Go', 'Node.js', 'GraphQL', 'REST API'],
    href: '/services/api',
  },
];

const stats = [
  { icon: CheckCircle, value: '150+', label: 'Projects Delivered' },
  { icon: Users, value: '80+', label: 'Happy Clients' },
  { icon: Zap, value: '99.9%', label: 'Uptime SLA' },
  { icon: Shield, value: '6+', label: 'Years Experience' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-transparent to-transparent" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-devhub-maroon/5 blur-3xl -translate-y-1/2" />
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
                Our Services
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground leading-tight">
                Full-Stack Solutions for{' '}
                <span className="text-gradient-maroon">Every Challenge</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12">
                From mobile applications to enterprise infrastructure, we deliver end-to-end
                technology solutions that drive growth and operational excellence.
              </p>
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon className="w-5 h-5 text-devhub-maroon-glow mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="pb-24">
          <div className="container-wide">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {services.map((service) => (
                <motion.div key={service.slug} variants={itemVariants} className="group">
                  <Link to={service.href} className="block h-full card-elevated p-8 hover:border-devhub-maroon/40 hover:-translate-y-2 hover:shadow-[0_0_40px_hsl(var(--devhub-maroon)/0.15)] transition-all duration-400">
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-devhub-maroon/20 border border-devhub-maroon/30 flex items-center justify-center mb-6 group-hover:bg-devhub-maroon/30 group-hover:border-devhub-maroon/50 group-hover:scale-110 transition-all duration-300">
                      <service.icon className="w-7 h-7 text-devhub-maroon-glow" />
                    </div>

                    {/* Title & Description */}
                    <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-devhub-maroon-glow transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircle className="w-3.5 h-3.5 text-devhub-maroon/60 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 text-[10px] font-bold bg-muted/20 text-muted-foreground border border-border/30 rounded-lg group-hover:border-devhub-maroon/25 group-hover:text-devhub-maroon-glow transition-all"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <div className="flex items-center gap-2 text-sm font-bold text-devhub-maroon group-hover:text-devhub-maroon-glow transition-colors group-hover:gap-3">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-devhub-navy relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute inset-0 bg-gradient-radial from-devhub-maroon/8 via-transparent to-transparent" />
          <div className="container-wide relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Not sure which service fits?
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Book a free 30-minute consultation and we'll recommend the best approach for your project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="btn-primary px-8 py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 group"
                >
                  <span className="relative z-10">Book a Free Consult</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/portfolio"
                  className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center justify-center"
                >
                  View Our Work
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
