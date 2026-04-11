import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Mobile Development', href: '/services/mobile' },
    { name: 'Web Development', href: '/services/web' },
    { name: 'System Development', href: '/services/systems' },
    { name: 'Hosting & Infrastructure', href: '/services/hosting' },
    { name: 'Database Solutions', href: '/services/database' },
    { name: 'API Development', href: '/services/api' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/team' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ],
  resources: [
    { name: 'Documentation', href: '/docs' },
    { name: 'Blog', href: '/blog' },
    { name: 'Case Studies', href: '/portfolio' },
    { name: 'Support', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-devhub-navy border-t border-border/30">
      {/* Status Bar */}
      <div className="border-b border-border/30 bg-background/50 backdrop-blur-sm">
        <div className="container-wide py-4 flex flex-wrap items-center justify-center gap-6 md:gap-12">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Available for new projects</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-devhub-maroon animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Based in Tanzania</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Serving clients globally</span>
          </div>
        </div>
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      <div className="relative container-wide py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-devhub-maroon to-devhub-maroon-glow flex items-center justify-center glow-maroon">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <div>
                <h3 className="font-bold text-xl text-foreground">DevHub Inc.</h3>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">
                  Full-Stack Technology
                </p>
              </div>
            </Link>
            
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              An elite, African-rooted global technology company. We build scalable, 
              production-ready systems that power businesses across Tanzania and beyond.
            </p>

            <div className="space-y-3">
              <a 
                href="mailto:hello@devhubinc.com" 
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@devhubinc.com
              </a>
              <a 
                href="tel:+255123456789" 
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors"
              >
                <Phone className="w-4 h-4" />
                +255 123 456 789
              </a>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                Dar es Salaam, Tanzania
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a 
                href="#" 
                className="p-2 rounded-lg bg-muted/30 hover:bg-devhub-maroon/20 hover:text-devhub-maroon-glow transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg bg-muted/30 hover:bg-devhub-maroon/20 hover:text-devhub-maroon-glow transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg bg-muted/30 hover:bg-devhub-maroon/20 hover:text-devhub-maroon-glow transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-devhub-maroon-glow transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} DevHub Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
