import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
    setIsSubmitting(false);
  };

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
                Contact Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                Let's Build Something
                <span className="text-gradient-maroon"> Amazing</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Ready to start your project? Get in touch with our team.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="pb-32">
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Get in Touch
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Have a project in mind? We'd love to hear about it. 
                    Send us a message and we'll respond within 24 hours.
                  </p>
                </div>

                <div className="space-y-6">
                  <a 
                    href="mailto:hello@devhub.co.tz"
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 hover:bg-devhub-maroon/10 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0 group-hover:bg-devhub-maroon transition-colors">
                      <Mail className="w-5 h-5 text-devhub-maroon group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-sm text-muted-foreground">hello@devhub.co.tz</p>
                    </div>
                  </a>

                  <a 
                    href="tel:+255123456789"
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 hover:bg-devhub-maroon/10 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0 group-hover:bg-devhub-maroon transition-colors">
                      <Phone className="w-5 h-5 text-devhub-maroon group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-sm text-muted-foreground">+255 123 456 789</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20">
                    <div className="w-12 h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-devhub-maroon" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-sm text-muted-foreground">Dar es Salaam, Tanzania</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20">
                    <div className="w-12 h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-devhub-maroon" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Business Hours</p>
                      <p className="text-sm text-muted-foreground">Mon - Fri: 9:00 AM - 6:00 PM EAT</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <div className="card-elevated p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-devhub-maroon" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">Send a Message</h3>
                      <p className="text-sm text-muted-foreground">Fill out the form below to start your journey</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border/50 focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-all text-foreground"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border/50 focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-all text-foreground"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border/50 focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-all text-foreground"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Interested In *
                        </label>
                        <select
                          required
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border/50 focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-all text-foreground appearance-none"
                        >
                          <option value="" className="bg-devhub-navy">Select a service</option>
                          <option value="mobile" className="bg-devhub-navy">Mobile App Development</option>
                          <option value="web" className="bg-devhub-navy">Web Development</option>
                          <option value="systems" className="bg-devhub-navy">System Development (ERP/CRM)</option>
                          <option value="hosting" className="bg-devhub-navy">Cloud Hosting & VPS</option>
                          <option value="database" className="bg-devhub-navy">Database Solutions</option>
                          <option value="api" className="bg-devhub-navy">API Development & Integration</option>
                          <option value="other" className="bg-devhub-navy">Other Solutions</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Project Details *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-colors text-foreground resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full px-8 py-4 rounded-xl text-base font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <span className="relative z-10">
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </span>
                      <Send className="w-5 h-5 relative z-10" />
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
