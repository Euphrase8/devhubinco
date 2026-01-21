import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Github, Linkedin, Mail, Code2, Database, Layers, Globe, Server } from 'lucide-react';

const founders = [
  {
    name: 'Joachim Euphrase',
    role: 'Co-Founder & Developer',
    expertise: ['React (Frontend)', 'Node.js (Backend)'],
    description: 'Full-stack engineer with a passion for building scalable user interfaces and real-time systems. Joachim leads frontend architecture and ensures our applications deliver exceptional user experiences across all platforms.',
    longBio: 'With years of experience in the React ecosystem, Joachim has architected and built numerous production applications ranging from mobile apps to complex web platforms. His expertise in real-time systems using WebSockets and his deep understanding of user experience principles make him an invaluable asset to every project.',
    skills: [
      { icon: Code2, label: 'React/React Native' },
      { icon: Layers, label: 'TypeScript' },
      { icon: Database, label: 'Node.js' },
      { icon: Globe, label: 'WebSockets' },
    ],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Kevin Mranda',
    role: 'Co-Founder & Developer',
    expertise: ['Laravel', 'Golang (Backend)'],
    description: 'Backend specialist focused on building robust, high-performance systems. Kevin architects our server infrastructure and ensures our APIs can handle enterprise-scale workloads with reliability and efficiency.',
    longBio: 'Kevin brings deep expertise in backend development with Go and Laravel, having built systems that process thousands of requests per second. His focus on clean architecture, database optimization, and secure API design ensures that every system we build is production-ready and scalable.',
    skills: [
      { icon: Server, label: 'Go/Golang' },
      { icon: Code2, label: 'Laravel/PHP' },
      { icon: Database, label: 'PostgreSQL' },
      { icon: Layers, label: 'System Design' },
    ],
    gradient: 'from-purple-500 to-pink-500',
  },
];

export default function Team() {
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
                Our Team
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
                The Engineers Behind
                <span className="text-gradient-maroon"> DevHub</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                A team of passionate developers building world-class technology 
                solutions from Tanzania.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Founders */}
        <section className="pb-32">
          <div className="container-wide">
            <div className="space-y-16">
              {founders.map((founder, index) => (
                <motion.div
                  key={founder.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="card-elevated p-8 md:p-12"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                    {/* Left - Avatar & Basic Info */}
                    <div className="text-center lg:text-left">
                      <div className={`w-48 h-48 mx-auto lg:mx-0 rounded-3xl bg-gradient-to-br ${founder.gradient} p-1 mb-6`}>
                        <div className="w-full h-full rounded-3xl bg-devhub-navy flex items-center justify-center">
                          <span className="text-6xl font-bold text-white">
                            {founder.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      
                      <h2 className="text-2xl font-bold text-foreground mb-2">
                        {founder.name}
                      </h2>
                      <p className="text-devhub-maroon font-medium mb-4">
                        {founder.role}
                      </p>
                      
                      <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
                        {founder.expertise.map((exp) => (
                          <span
                            key={exp}
                            className="px-3 py-1 text-sm font-medium bg-muted/50 text-muted-foreground rounded-full"
                          >
                            {exp}
                          </span>
                        ))}
                      </div>

                      {/* Social Links */}
                      <div className="flex justify-center lg:justify-start gap-3">
                        <a href="#" className="p-3 rounded-xl bg-muted/30 hover:bg-devhub-maroon/20 text-muted-foreground hover:text-devhub-maroon-glow transition-all">
                          <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-3 rounded-xl bg-muted/30 hover:bg-devhub-maroon/20 text-muted-foreground hover:text-devhub-maroon-glow transition-all">
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-3 rounded-xl bg-muted/30 hover:bg-devhub-maroon/20 text-muted-foreground hover:text-devhub-maroon-glow transition-all">
                          <Mail className="w-5 h-5" />
                        </a>
                      </div>
                    </div>

                    {/* Right - Details */}
                    <div className="lg:col-span-2">
                      <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                        {founder.description}
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-8">
                        {founder.longBio}
                      </p>

                      {/* Skills */}
                      <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                        Core Skills
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {founder.skills.map((skill) => (
                          <div
                            key={skill.label}
                            className="flex flex-col items-center gap-3 p-4 rounded-xl bg-muted/20 hover:bg-devhub-maroon/10 transition-colors"
                          >
                            <skill.icon className="w-6 h-6 text-devhub-maroon" />
                            <span className="text-sm text-muted-foreground text-center">
                              {skill.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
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
