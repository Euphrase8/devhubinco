import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
            <div className="flex flex-col-reverse md:flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Contact Info - Mobile First */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="md:order-2 lg:order-none lg:w-1/3 space-y-6 lg:space-y-8"
              >
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-3 lg:mb-4">
                    Get in Touch
                  </h2>
                  <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                    Have a project in mind? We'd love to hear about it. 
                    Send us a message and we'll respond within 24 hours.
                  </p>
                </div>

                <div className="space-y-4 lg:space-y-6">
                  <a 
                    href="mailto:hello@devhubinc.com"
                    className="flex items-start gap-3 lg:gap-4 p-3 lg:p-4 rounded-xl bg-muted/20 hover:bg-devhub-maroon/10 transition-colors group"
                  >
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0 group-hover:bg-devhub-maroon transition-colors">
                      <Mail className="w-4 lg:w-5 h-4 lg:h-5 text-devhub-maroon group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm lg:text-base">Email</p>
                      <p className="text-xs lg:text-sm text-muted-foreground">hello@devhubinc.com</p>
                    </div>
                  </a>

                  <a 
                    href="tel:+255123456789"
                    className="flex items-start gap-3 lg:gap-4 p-3 lg:p-4 rounded-xl bg-muted/20 hover:bg-devhub-maroon/10 transition-colors group"
                  >
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0 group-hover:bg-devhub-maroon transition-colors">
                      <Phone className="w-4 lg:w-5 h-4 lg:h-5 text-devhub-maroon group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm lg:text-base">Phone</p>
                      <p className="text-xs lg:text-sm text-muted-foreground">+255 123 456 789</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 lg:gap-4 p-3 lg:p-4 rounded-xl bg-muted/20">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 lg:w-5 h-4 lg:h-5 text-devhub-maroon" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm lg:text-base">Location</p>
                      <p className="text-xs lg:text-sm text-muted-foreground">Dar es Salaam, Tanzania</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 lg:gap-4 p-3 lg:p-4 rounded-xl bg-muted/20">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 lg:w-5 h-4 lg:h-5 text-devhub-maroon" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm lg:text-base">Business Hours</p>
                      <p className="text-xs lg:text-sm text-muted-foreground">Mon - Fri: 9:00 AM - 6:00 PM EAT</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form - Mobile First (Prioritized) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="md:order-1 lg:order-none lg:w-2/3 w-full"
              >
                <div className="card-elevated p-6 md:p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-6 lg:mb-8">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-devhub-maroon/20 flex items-center justify-center">
                      <MessageSquare className="w-4 lg:w-5 h-4 lg:h-5 text-devhub-maroon" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">Send a Message</h3>
                      <p className="text-sm text-muted-foreground">Fill out the form below</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
                    <div className="grid grid-cols-1 gap-5 lg:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-colors text-foreground"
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
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-colors text-foreground"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 lg:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon outline-none transition-colors text-foreground"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Service Interested In
                        </label>
                        <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
                          <SelectTrigger className="w-full h-12 rounded-xl bg-muted/30 border border-border focus:border-devhub-maroon focus:ring-1 focus:ring-devhub-maroon text-foreground">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mobile">Mobile Development</SelectItem>
                            <SelectItem value="web">Web Development</SelectItem>
                            <SelectItem value="systems">System Development</SelectItem>
                            <SelectItem value="hosting">Hosting & Infrastructure</SelectItem>
                            <SelectItem value="database">Database Issues</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Project Details *
                      </label>
                      <textarea
                        required
                        rows={4}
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
