import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search, AlertCircle } from "lucide-react";

export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background dark flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-devhub-maroon/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-lg text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-devhub-maroon/20 border border-devhub-maroon/30 mb-8">
            <AlertCircle className="w-10 h-10 text-devhub-maroon-glow" />
          </div>
          
          <h1 className="text-8xl md:text-9xl font-black text-foreground mb-4 tracking-tighter">
            404
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            System Route <span className="text-devhub-maroon-glow">Not Found</span>
          </h2>
          
          <p className="text-muted-foreground text-lg mb-12 max-w-md mx-auto leading-relaxed">
            The path <code className="px-2 py-0.5 rounded bg-muted font-mono text-sm text-devhub-maroon-glow">{location.pathname}</code> does not exist on this server or has been migrated.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="btn-primary px-8 py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 w-full sm:w-auto overflow-hidden group"
            >
              <Home className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Return Home</span>
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
          
          <div className="mt-16 pt-8 border-t border-border/20">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-4">
              <Link to="/services" className="hover:text-devhub-maroon-glow transition-colors">Services</Link>
              <span className="w-1 h-1 rounded-full bg-border" />
              <Link to="/portfolio" className="hover:text-devhub-maroon-glow transition-colors">Portfolio</Link>
              <span className="w-1 h-1 rounded-full bg-border" />
              <Link to="/blog" className="hover:text-devhub-maroon-glow transition-colors">Blog</Link>
              <span className="w-1 h-1 rounded-full bg-border" />
              <Link to="/contact" className="hover:text-devhub-maroon-glow transition-colors">Contact</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
