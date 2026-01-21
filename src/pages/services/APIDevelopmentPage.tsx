import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Database, Code2, Shield, Zap } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function APIDevelopmentPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-devhub-navy/10 border border-devhub-navy/30 mb-6">
                <Database className="w-4 h-4 text-devhub-maroon-glow" />
                <span className="text-sm font-semibold text-devhub-maroon-glow uppercase tracking-widest">
                  API Development
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                API Development &
                <span className="text-gradient-maroon"> Integration</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Custom RESTful and GraphQL APIs with third-party system integrations. Scalable backend services for modern applications.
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
                  API Development Excellence
                </h2>
                
                <div className="space-y-3">
                  {[
                    'RESTful and GraphQL API design',
                    'Third-party system integrations',
                    'Authentication and authorization',
                    'Rate limiting and security measures',
                    'API documentation and testing',
                    'Performance optimization and caching'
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
                    <Zap className="w-12 h-12 text-devhub-maroon mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-foreground mb-1">API Excellence</h3>
                    <p className="text-muted-foreground text-sm">Seamless integration solutions</p>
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
                Technologies We Implement
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                Modern API frameworks and integration tools
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'REST API', icon: Code2 },
                { name: 'GraphQL', icon: Database },
                { name: 'Node.js', icon: Shield },
                { name: 'Python', icon: Zap },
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
                Our API Development Process
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                A comprehensive approach to building robust API solutions
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: 1, title: 'Design', desc: 'API specification and architecture' },
                { step: 2, title: 'Development', desc: 'Implementation with best practices' },
                { step: 3, title: 'Testing', desc: 'Comprehensive testing and validation' },
                { step: 4, title: 'Documentation', desc: 'Clear docs and integration guides' },
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-elevated p-4 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-devhub-navy to-devhub-maroon-glow flex items-center justify-center text-white font-bold mx-auto mb-3 text-sm">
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
                  Need API Development Services?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Let's build powerful APIs that connect your systems seamlessly.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2 group"
                  >
                    <span className="relative z-10">Start Your API Project</span>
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