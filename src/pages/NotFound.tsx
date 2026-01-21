import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Code2, Briefcase, Users, Mail, FileText } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-devhub-navy to-background overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-devhub-maroon/5 blur-3xl pointer-events-none" />
      
      <div className="relative z-10 container-wide text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto space-y-8"
        >
          {/* Error code */}
          <div className="relative inline-block">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
              className="text-8xl md:text-9xl font-bold text-devhub-maroon-glow mb-4"
            >
              404
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-2 -right-2 w-8 h-8 bg-devhub-maroon rounded-full"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute -bottom-2 -left-2 w-6 h-6 bg-devhub-maroon-glow rounded-full"
            />
          </div>
          
          {/* Error message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Oops! Page Not Found
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              The page you're looking for doesn't exist or has been moved. Don't worry, you can explore other parts of our site while we help you find what you need.
            </p>
          </motion.div>
          
          {/* Navigation options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 max-w-md mx-auto"
          >
            <Link
              to="/"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-devhub-maroon to-devhub-maroon-glow text-white font-medium hover:opacity-90 transition-opacity"
            >
              <Home size={18} />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border/50 bg-muted/30 text-foreground font-medium hover:bg-muted/50 transition-colors"
            >
              <Code2 size={18} />
              Our Services
            </Link>
          </motion.div>
          
          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 pt-8 border-t border-border/30"
          >
            <h2 className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-6">
              Quick Links
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { to: '/', label: 'Home', icon: Home },
                { to: '/services', label: 'Services', icon: Code2 },
                { to: '/portfolio', label: 'Portfolio', icon: Briefcase },
                { to: '/team', label: 'Team', icon: Users },
                { to: '/contact', label: 'Contact', icon: Mail },
                { to: '/about', label: 'About', icon: FileText },
              ].map((link, index) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className="p-3 rounded-xl bg-gradient-to-br from-devhub-maroon/10 to-devhub-navy/20 border border-devhub-maroon/20 group-hover:from-devhub-maroon/20 group-hover:to-devhub-maroon/10 group-hover:border-devhub-maroon/40 transition-all duration-300">
                      <Icon className="w-5 h-5 text-devhub-maroon group-hover:text-devhub-maroon-glow transition-colors" />
                    </div>
                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
          
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8"
          >
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 mx-auto text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Go Back
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
