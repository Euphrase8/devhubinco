import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Globe, Server, Cloud, Wrench, Database } from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    title: 'Mobile Application Development',
    description: 'Native and cross-platform mobile experiences using React Native. Full-stack integration with seamless Android and iOS deployment pipelines.',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL'],
    href: '/services/mobile',
    color: 'from-devhub-maroon to-devhub-maroon-glow',
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'High-performance, SEO-optimized web applications built with modern frameworks. Responsive designs that convert visitors into customers.',
    technologies: ['React', 'PHP', 'Laravel', 'Next.js'],
    href: '/services/web',
    color: 'from-devhub-navy to-devhub-maroon',
  },
  {
    icon: Server,
    title: 'System Development',
    description: 'Enterprise-grade custom systems and APIs. Scalable backend architectures powered by Go and Node.js for mission-critical operations.',
    technologies: ['Go', 'Node.js', 'PostgreSQL', 'MongoDB'],
    href: '/services/systems',
    color: 'from-devhub-black to-devhub-navy',
  },
  {
    icon: Cloud,
    title: 'Hosting & Infrastructure',
    description: 'VPS-based hosting with robust deployment pipelines. Secure server configuration, monitoring, and 24/7 system availability.',
    technologies: ['Docker', 'Kubernetes', 'Nginx', 'Linux'],
    href: '/services/hosting',
    color: 'from-devhub-gray to-devhub-maroon',
  },
  {
    icon: Wrench,
    title: 'Database Issues',
    description: 'Professional database diagnostics, optimization, and repair services. Complete database maintenance workflows with performance monitoring.',
    technologies: ['Diagnostics', 'Optimization', 'Maintenance', 'Performance'],
    href: '/services/database',
    color: 'from-devhub-maroon to-devhub-black',
  },
  {
    icon: Database,
    title: 'API Development & Integration',
    description: 'Custom RESTful and GraphQL APIs with third-party system integrations. Scalable backend services for modern applications.',
    technologies: ['REST API', 'GraphQL', 'Node.js', 'Python', 'Integration'],
    href: '/services/api',
    color: 'from-devhub-navy to-devhub-maroon-glow',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ServicesSection() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-dots opacity-30" />
      
      <div className="container-wide relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Full-Stack Solutions for
            <span className="text-gradient-maroon"> Modern Businesses</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From mobile applications to enterprise systems, we deliver end-to-end 
            technology solutions that drive growth and operational excellence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className={`group ${index === services.length - 1 && services.length % 3 === 1 ? 'lg:col-start-2' : ''}`}
            >
              <Link
                to={service.href}
                className="block h-full card-elevated p-8 hover:border-devhub-maroon/30 transition-all duration-500 group-hover:-translate-y-2"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-devhub-maroon-glow transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <div className="flex items-center gap-2 text-sm font-medium text-devhub-maroon group-hover:text-devhub-maroon-glow transition-colors">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white"
          >
            <span className="relative z-10">Explore All Services</span>
            <ArrowRight className="w-5 h-5 relative z-10" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
