import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Enterprise Resource Management',
    category: 'System Development',
    description: 'A comprehensive ERP system built for a manufacturing company, handling inventory, HR, and financial operations.',
    technologies: ['Go', 'React', 'PostgreSQL', 'Docker'],
    image: '/placeholder.svg',
  },
  {
    title: 'Mobile Banking Application',
    category: 'Mobile Development',
    description: 'Secure mobile banking app with real-time transactions, biometric authentication, and push notifications.',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'WebSockets'],
    image: '/placeholder.svg',
  },
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'Full-featured e-commerce platform with payment integration, inventory management, and analytics dashboard.',
    technologies: ['Laravel', 'React', 'MySQL', 'Redis'],
    image: '/placeholder.svg',
  },
  {
    title: 'Healthcare Management System',
    category: 'System Development',
    description: 'Patient management system for clinics with appointment scheduling, medical records, and billing.',
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
    image: '/placeholder.svg',
  },
];

export default function Portfolio() {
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
                Our Work
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Projects That
                <span className="text-gradient-maroon"> Deliver Results</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Explore our portfolio of successful projects across various industries.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="pb-32">
          <div className="container-wide">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="card-elevated overflow-hidden">
                    {/* Image */}
                    <div className="aspect-video bg-gradient-to-br from-devhub-navy-light to-devhub-navy relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold text-devhub-maroon/30">
                          {project.title.split(' ').map(w => w[0]).join('')}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-devhub-maroon/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        <button className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                          <ExternalLink className="w-5 h-5 text-white" />
                        </button>
                        <button className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                          <Github className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <span className="text-xs font-medium text-devhub-maroon uppercase tracking-wider">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-semibold text-foreground mt-2 mb-3 group-hover:text-devhub-maroon-glow transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <p className="text-muted-foreground mb-4">
                Have a project in mind?
              </p>
              <Link
                to="/contact"
                className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white inline-flex items-center gap-2"
              >
                <span className="relative z-10">Start Your Project</span>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
