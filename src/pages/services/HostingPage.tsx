import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Server, Database, Wrench } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function HostingPage() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-transparent to-transparent" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-devhub-gray/10 border border-devhub-gray/30 mb-6">
                <Cloud className="w-4 h-4 text-devhub-maroon-glow" />
                <span className="text-sm font-semibold text-devhub-maroon-glow uppercase tracking-widest">
                  Hosting & Infrastructure
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Hosting &
                <span className="text-gradient-maroon"> Infrastructure</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                VPS-based hosting with robust deployment pipelines. Secure server configuration, monitoring, and 24/7 system availability.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Reliable Hosting Solutions
                </h2>
                
                <div className="space-y-3">
                  {[
                    'VPS setup and management',
                    'Container orchestration with Docker/Kubernetes',
                    'CI/CD pipeline configuration',
                    'SSL certificates and security hardening',
                    '24/7 monitoring and automated alerts',
                    'Performance optimization and scaling'
                  ].map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <div className="w-2 h-2 rounded-full bg-devhub-maroon mt-2 flex-shrink-0" />
                      <p className="text-muted-foreground text-sm">{feature}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-video bg-gradient-to-br from-devhub-navy/50 to-devhub-maroon/10 rounded-xl border border-border/50 p-6 flex items-center justify-center">
                  <div className="text-center">
                    <Server className="w-12 h-12 text-devhub-maroon mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-foreground mb-1">Infrastructure Excellence</h3>
                    <p className="text-muted-foreground text-sm">Robust and scalable hosting</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-12 bg-muted/20">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-xl font-bold text-foreground mb-2">
                Technologies We Deploy
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                Enterprise-grade infrastructure and deployment tools
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Docker', icon: Cloud },
                { name: 'Kubernetes', icon: Server },
                { name: 'Nginx', icon: Wrench },
                { name: 'Linux', icon: Database },
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-elevated p-4 text-center"
                >
                  <tech.icon className="w-6 h-6 text-devhub-maroon mx-auto mb-2" />
                  <h3 className="font-semibold text-foreground text-sm">{tech.name}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-12">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-xl font-bold text-foreground mb-2">
                Our Deployment Process
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                A systematic approach to infrastructure setup and management
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: 1, title: 'Setup', desc: 'Environment provisioning and configuration' },
                { step: 2, title: 'Security', desc: 'Hardening and protection measures' },
                { step: 3, title: 'Deployment', desc: 'Application deployment and testing' },
                { step: 4, title: 'Monitoring', desc: 'Ongoing maintenance and optimization' },
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-elevated p-4 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-devhub-gray to-devhub-maroon flex items-center justify-center text-white font-bold mx-auto mb-3 text-sm">
                    {process.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{process.title}</h3>
                  <p className="text-xs text-muted-foreground">{process.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Ready for Professional Hosting?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Let's set up a robust infrastructure for your applications.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2 group"
                  >
                    <span className="relative z-10">Get Started</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/services"
                    className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center justify-center gap-2"
                  >
                    Explore Other Services
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}