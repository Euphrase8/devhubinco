import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Smartphone, Server, Cloud, Wrench, Database } from 'lucide-react';
import TerminalBackground from '@/components/effects/TerminalBackground';

const TanzaniaMap3D = lazy(() => import('@/components/3d/TanzaniaMap3D'));

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Terminal Background */}
      <TerminalBackground />
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-transparent to-background pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-devhub-maroon/5 via-transparent to-transparent pointer-events-none" />
      
      {/* 3D Map */}
      <div className="absolute inset-0 flex items-center justify-center opacity-60">
        <div className="w-full max-w-2xl aspect-square">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border-2 border-devhub-maroon/30 animate-pulse" />
            </div>
          }>
            <TanzaniaMap3D />
          </Suspense>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container-wide pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-devhub-maroon/10 border border-devhub-maroon/30 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-devhub-maroon-glow animate-pulse" />
            <span className="text-sm font-medium text-devhub-maroon-glow">
              Full-Stack Engineering Excellence
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            <span className="text-foreground">Building the </span>
            <span className="text-gradient-maroon">Digital Future</span>
            <br />
            <span className="text-foreground">of </span>
            <span className="text-gradient-maroon">Africa</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            We are DevHub Inc. — a full-stack, mobile-first engineering company 
            crafting production-ready systems that scale from Tanzania to the world.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              to="/contact"
              className="btn-primary px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center gap-2 group"
            >
              <span className="relative z-10">Request a Service</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center gap-2"
            >
              View Our Expertise
            </Link>
            <Link
              to="/team"
              className="px-8 py-4 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Talk to Our Engineers →
            </Link>
          </motion.div>

          {/* Service Icons Circle Layout */}
          <div className="relative h-[300px] mt-20 flex items-center justify-center">
            {/* Orbit lines */}
            <div className="absolute w-[400px] h-[400px] border border-devhub-maroon/10 rounded-full" />
            <div className="absolute w-[600px] h-[600px] border border-devhub-maroon/5 rounded-full" />
            
            <div className="relative w-full max-w-2xl flex flex-wrap items-center justify-center gap-4 sm:gap-8">
              {[
                { icon: Smartphone, label: 'Mobile Apps' },
                { icon: Code2, label: 'Web Development' },
                { icon: Server, label: 'Systems' },
                { icon: Cloud, label: 'Infrastructure' },
                { icon: Wrench, label: 'Hardware' },
                { icon: Database, label: 'API Services' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1, translateY: -5 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="flex flex-col items-center gap-2 group cursor-pointer z-10"
                >
                  <div className="p-4 rounded-2xl bg-muted/20 border border-border/30 backdrop-blur-sm group-hover:border-devhub-maroon/50 group-hover:bg-devhub-maroon/10 transition-all duration-300">
                    <item.icon className="w-6 h-6 text-muted-foreground group-hover:text-devhub-maroon-glow transition-colors" />
                  </div>
                  <span className="text-[10px] md:text-xs text-muted-foreground group-hover:text-foreground transition-colors uppercase tracking-wider font-medium">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-devhub-maroon"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
