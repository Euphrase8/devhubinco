import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Github, Linkedin, Mail, Code2, Database, Layers, Globe, Server, Cpu, Zap, Shield, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const founders = [
  {
    name: 'Joachim Euphrase',
    role: 'Co-Founder & Lead Engineer',
    expertise: ['Mobile & Frontend Architecture', 'Real-time Systems'],
    description: 'Expert in architecting scalable React ecosystems and cross-platform mobile experiences. Joachim drives the visual and interactive excellence of every DevHub product.',
    longBio: 'With a deep background in React and React Native, Joachim has spent years building production-grade applications for diverse industries. He specializes in WebSocket-driven real-time interfaces and ensuring high-performance Core Web Vitals across complex web platforms.',
    skills: [
      { icon: Code2, label: 'React / Native' },
      { icon: Zap, label: 'Frontend Arch' },
      { icon: Globe, label: 'WebSockets' },
      { icon: Layers, label: 'TypeScript' },
    ],
    gradient: 'from-[#800020] to-[#E6004D]',
    github: 'https://github.com/Euphrase8',
    linkedin: '#',
  },
  {
    name: 'Kevin Mranda',
    role: 'Co-Founder & Backend Architect',
    expertise: ['System Scalability', 'API Design'],
    description: 'Specialist in building high-concurrency backend systems and distributed architectures. Kevin ensures the backbone of our applications is secure and infinitely scalable.',
    longBio: 'Kevin brings enterprise-level expertise in Go and Laravel. He focuses on microservices architecture, database optimization, and secure API gateways. His engineering philosophy centers on reliability, speed, and building systems that can handle millions of requests without failure.',
    skills: [
      { icon: Server, label: 'Go / Golang' },
      { icon: Cpu, label: 'System Design' },
      { icon: Database, label: 'PostgreSQL' },
      { icon: Shield, label: 'Security' },
    ],
    gradient: 'from-devhub-maroon to-devhub-maroon-glow',
    github: '#',
    linkedin: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Team() {
  return (
    <div className="min-h-screen bg-background dark">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-devhub-navy via-transparent to-transparent" />
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] rounded-full bg-devhub-maroon/5 blur-3xl pointer-events-none" />
          
          <div className="container-wide relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-sm font-bold text-devhub-maroon uppercase tracking-[0.3em] mb-4 block">
                The Architects
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground tracking-tight">
                Engineering the <br/>
                <span className="text-gradient-maroon">Future of Digital</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                We are more than developers. We are product builders, system architects, 
                and technology partners committed to Tanzanian digital excellence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Founders Section */}
        <section className="pb-32 px-6">
          <div className="container-wide">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
            >
              {founders.map((founder, index) => (
                <motion.div
                  key={founder.name}
                  variants={itemVariants}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-devhub-maroon/10 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative h-full bg-card/40 backdrop-blur-md border border-border/50 rounded-[2.5rem] overflow-hidden hover:border-devhub-maroon/40 transition-all duration-500 hover:shadow-[0_0_80px_-10px_rgba(128,0,32,0.15)] p-2">
                    <div className="bg-devhub-navy rounded-[2rem] p-8 md:p-10 h-full flex flex-col">
                      {/* Top Info */}
                      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-10">
                        <div className="relative flex-shrink-0">
                          <div className={`w-40 h-40 rounded-[2rem] bg-gradient-to-br ${founder.gradient} p-1 transform group-hover:scale-105 transition-transform duration-500`}>
                            <div className="w-full h-full rounded-[1.9rem] bg-devhub-navy flex items-center justify-center overflow-hidden border border-white/5">
                              <span className="text-5xl font-black text-white/90">
                                {founder.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                          </div>
                          <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-devhub-maroon flex items-center justify-center text-white shadow-lg shadow-devhub-maroon/40 border border-white/10 group-hover:rotate-12 transition-transform">
                            <Zap className="w-5 h-5 fill-white" />
                          </div>
                        </div>
                        
                        <div className="text-center md:text-left flex-1">
                          <h2 className="text-3xl font-bold text-foreground mb-1 group-hover:text-devhub-maroon-glow transition-colors">
                            {founder.name}
                          </h2>
                          <p className="text-devhub-maroon-glow font-bold text-sm tracking-wider uppercase mb-4">
                            {founder.role}
                          </p>
                          <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                            {founder.expertise.map(exp => (
                              <span key={exp} className="px-3 py-1 text-[10px] font-bold bg-muted/20 border border-border/30 rounded-full text-muted-foreground uppercase tracking-widest group-hover:border-devhub-maroon/30 transition-colors">
                                {exp}
                              </span>
                            ))}
                          </div>
                          
                          <div className="flex justify-center md:justify-start gap-3">
                            <a href={founder.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-muted/10 border border-border/30 flex items-center justify-center text-muted-foreground hover:bg-devhub-maroon/20 hover:text-white transition-all">
                              <Github className="w-5 h-5" />
                            </a>
                            <a href={founder.linkedin} className="w-10 h-10 rounded-xl bg-muted/10 border border-border/30 flex items-center justify-center text-muted-foreground hover:bg-devhub-maroon/20 hover:text-white transition-all">
                              <Linkedin className="w-5 h-5" />
                            </a>
                            <a href={`mailto:hello@devhub.co.tz`} className="w-10 h-10 rounded-xl bg-muted/10 border border-border/30 flex items-center justify-center text-muted-foreground hover:bg-devhub-maroon/20 hover:text-white transition-all">
                              <Mail className="w-5 h-5" />
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <div className="flex-1 space-y-4 mb-10">
                        <p className="text-lg text-muted-foreground/90 font-medium leading-relaxed italic border-l-2 border-devhub-maroon/40 pl-4 py-1">
                          "{founder.description}"
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {founder.longBio}
                        </p>
                      </div>

                      {/* Skills Grid */}
                      <div>
                        <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">
                          Specialized Competencies
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {founder.skills.map((skill) => (
                            <div
                              key={skill.label}
                              className="bg-card/30 border border-border/40 rounded-2xl p-4 flex flex-col items-center gap-2 group/skill hover:border-devhub-maroon/30 hover:bg-devhub-maroon/5 transition-all duration-300"
                            >
                              <skill.icon className="w-5 h-5 text-devhub-maroon-glow group-hover/skill:scale-110 transition-transform" />
                              <span className="text-[10px] font-bold text-muted-foreground text-center">
                                {skill.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Hiring/Collaboration CTA */}
        <section className="py-24 bg-devhub-navy relative overflow-hidden border-t border-border/10">
          <div className="absolute inset-0 bg-grid opacity-15" />
          <div className="container-wide relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in working with us?</h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Whether you have a groundbreaking idea or need to scale your existing operation,
                our engineering-first approach ensures success.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary px-8 py-4 rounded-xl text-base font-bold text-white flex items-center justify-center gap-2 group w-full sm:w-auto">
                  <span className="relative z-10">Contact the Founders</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/portfolio" className="btn-outline-glow px-8 py-4 rounded-xl text-base font-semibold text-foreground flex items-center justify-center gap-2 w-full sm:w-auto">
                  View Our Results
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
