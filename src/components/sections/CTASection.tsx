import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Rocket } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-devhub-maroon/20 via-devhub-navy to-devhub-black" />
      <div className="absolute inset-0 bg-grid opacity-10" />
      
      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-devhub-maroon/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-devhub-maroon/10 rounded-full blur-3xl" />
      
      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="w-20 h-20 rounded-3xl bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center mx-auto mb-8 glow-maroon"
          >
            <Rocket className="w-10 h-10 text-white" />
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Ready to Build Something
            <span className="text-gradient"> Extraordinary?</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Let's transform your vision into a production-ready reality. 
            Our team is ready to architect, build, and deploy your next big idea.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="btn-primary px-10 py-5 rounded-xl text-lg font-semibold text-white flex items-center gap-3 group"
            >
              <span className="relative z-10">Start Your Project</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="btn-outline-glow px-10 py-5 rounded-xl text-lg font-semibold text-foreground flex items-center gap-3"
            >
              <MessageSquare className="w-5 h-5" />
              Schedule a Call
            </Link>
          </div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Available for new projects
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-devhub-maroon" />
              Based in Tanzania
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Serving clients globally
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
