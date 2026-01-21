import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ArrowRight, Smartphone, Globe, Server, Cloud, Wrench, Database } from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    title: 'Mobile Application Development',
    description: 'Native and cross-platform mobile experiences using React Native. Full-stack integration with seamless Android and iOS deployment pipelines.',
    features: [
      'React Native cross-platform development',
      'Native Android and iOS optimization',
      'Real-time features with WebSockets',
      'Push notifications and deep linking',
      'App store deployment and management',
    ],
    technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Firebase'],
    href: '/services/mobile',
    color: 'from-devhub-maroon to-devhub-maroon-glow',
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'High-performance, SEO-optimized web applications built with modern frameworks. Responsive designs that convert visitors into customers.',
    features: [
      'React and Next.js applications',
      'PHP and Laravel backends',
      'SEO optimization and performance',
      'E-commerce integrations',
      'Content management systems',
    ],
    technologies: ['React', 'PHP', 'Laravel', 'Next.js', 'WordPress'],
    href: '/services/web',
    color: 'from-devhub-navy to-devhub-maroon',
  },
  {
    icon: Server,
    title: 'System Development',
    description: 'Enterprise-grade custom systems and APIs. Scalable backend architectures powered by Go and Node.js for mission-critical operations.',
    features: [
      'Custom enterprise software',
      'API design and development',
      'Microservices architecture',
      'Database design and optimization',
      'Third-party integrations',
    ],
    technologies: ['Go', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis'],
    href: '/services/systems',
    color: 'from-devhub-black to-devhub-navy',
  },
  {
    icon: Cloud,
    title: 'Hosting & Infrastructure',
    description: 'VPS-based hosting with robust deployment pipelines. Secure server configuration, monitoring, and 24/7 system availability.',
    features: [
      'VPS setup and management',
      'Container orchestration',
      'CI/CD pipeline configuration',
      'SSL and security hardening',
      '24/7 monitoring and alerts',
    ],
    technologies: ['Docker', 'Kubernetes', 'Nginx', 'Linux', 'AWS/GCP'],
    href: '/services/hosting',
    color: 'from-devhub-gray to-devhub-maroon',
  },
  {
    icon: Wrench,
    title: 'Database Issues',
    description: 'Professional database diagnostics, optimization, and repair services. Complete database maintenance workflows with performance monitoring.',
    features: [
      'Database diagnostics and analysis',
      'Performance optimization',
      'Data recovery and backup',
      'Schema design and migration',
      'Query optimization',
    ],
    technologies: ['Diagnostics', 'Optimization', 'Backup', 'Migration', 'Monitoring'],
    href: '/services/database',
    color: 'from-devhub-maroon to-devhub-black',
  },
  {
    icon: Database,
    title: 'API Development & Integration',
    description: 'Custom RESTful and GraphQL APIs with third-party system integrations. Scalable backend services for modern applications.',
    features: [
      'RESTful and GraphQL API design',
      'Third-party system integrations',
      'Authentication and authorization',
      'Rate limiting and security',
      'API documentation and testing',
    ],
    technologies: ['REST API', 'GraphQL', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB'],
    href: '/services/api',
    color: 'from-devhub-navy to-devhub-maroon-glow',
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-transparent to-transparent" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          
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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Full-Stack Solutions for
                <span className="text-gradient-maroon"> Every Challenge</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                From mobile applications to enterprise infrastructure, we deliver 
                end-to-end technology solutions that drive growth.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services List */}
        <section className="pb-32">
          <div className="container-wide">
            <div className="space-y-12">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card-elevated p-8 md:p-10"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left - Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-6 mb-6">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}>
                          <service.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                            {service.title}
                          </h2>
                          <p className="text-muted-foreground leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-devhub-maroon" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right - CTA */}
                    <div className="flex flex-col justify-center items-start lg:items-end">
                      <Link
                        to="/contact"
                        className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center gap-2 group"
                      >
                        <span className="relative z-10">Request Service</span>
                        <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
