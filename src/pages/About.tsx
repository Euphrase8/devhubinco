import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Target, Users, Globe, Award } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Engineering Excellence',
    description: 'We build systems that are robust, scalable, and maintainable. Quality is never compromised.',
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'Your success is our success. We work as an extension of your team, not just a vendor.',
  },
  {
    icon: Globe,
    title: 'African Innovation',
    description: 'Proudly rooted in Tanzania, we bring world-class technology solutions to global markets.',
  },
  {
    icon: Award,
    title: 'Continuous Growth',
    description: 'Technology evolves, and so do we. We stay ahead of trends to deliver cutting-edge solutions.',
  },
];

export default function About() {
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
              className="max-w-3xl"
            >
              <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Building the Digital
                <span className="text-gradient-maroon"> Backbone</span> of Africa
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                DevHub Inc. is a full-stack technology company headquartered in Tanzania. 
                We specialize in building production-ready systems that power businesses 
                across the continent and beyond.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 bg-devhub-navy relative">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="container-wide relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Founded by engineers with a shared vision, DevHub Inc. emerged from a 
                    simple belief: Africa deserves world-class technology built by Africans.
                  </p>
                  <p>
                    We started as two developers working on local projects, but our ambition 
                    was always global. Today, we architect systems that handle enterprise-scale 
                    workloads, from real-time applications to complex backend infrastructures.
                  </p>
                  <p>
                    Our expertise spans the full technology stack—from mobile-first React Native 
                    applications to high-performance Go microservices, and everything in between.
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-devhub-maroon/20 to-devhub-navy-light border border-border/30 flex items-center justify-center">
                  <div className="text-6xl font-bold text-gradient">DH</div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-devhub-maroon/20 blur-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we build.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-elevated p-8"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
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
