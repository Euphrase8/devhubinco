import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Code2, Database, Cloud } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function MobileDevelopmentPage() {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-devhub-maroon/10 border border-devhub-maroon/30 mb-6">
                <Smartphone className="w-4 h-4 text-devhub-maroon-glow" />
                <span className="text-sm font-semibold text-devhub-maroon-glow uppercase tracking-widest">
                  Mobile Development
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Mobile Application
                <span className="text-gradient-maroon"> Development</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Native and cross-platform mobile experiences using React Native. Full-stack integration with seamless Android and iOS deployment pipelines.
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
                  Comprehensive Mobile Solutions
                </h2>
                
                <div className="space-y-3">
                  {[
                    'React Native cross-platform development',
                    'Native Android and iOS optimization',
                    'Real-time features with WebSockets',
                    'Push notifications and deep linking',
                    'App store deployment and management',
                    'Performance optimization and analytics'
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
                    <Smartphone className="w-12 h-12 text-devhub-maroon mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-foreground mb-1">Mobile Excellence</h3>
                    <p className="text-muted-foreground text-sm">Cross-platform native experience</p>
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
                Technologies We Use
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                Cutting-edge tools and frameworks for exceptional mobile experiences
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'React Native', icon: Smartphone },
                { name: 'TypeScript', icon: Code2 },
                { name: 'Node.js', icon: Cloud },
                { name: 'PostgreSQL', icon: Database },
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
                Our Development Process
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                A structured approach to delivering exceptional mobile applications
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { step: 1, title: 'Discovery', desc: 'Understanding your requirements and goals' },
                { step: 2, title: 'Design', desc: 'Creating intuitive user interfaces and experiences' },
                { step: 3, title: 'Development', desc: 'Building with best practices and quality' },
                { step: 4, title: 'Launch', desc: 'Deployment and ongoing support' },
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-elevated p-4 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center text-white font-bold mx-auto mb-3 text-sm">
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
                  Ready to Build Your Mobile App?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Let's discuss your mobile application needs and bring your vision to life.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2 group"
                  >
                    <span className="relative z-10">Start Your Project</span>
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