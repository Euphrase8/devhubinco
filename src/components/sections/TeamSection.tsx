import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Code2, Database, Layers } from 'lucide-react';

const founders = [
  {
    name: 'Joachim Euphrase',
    role: 'Co-Founder & Developer',
    expertise: ['React (Frontend)', 'Node.js (Backend)'],
    description: 'Full-stack engineer with a passion for building scalable user interfaces and real-time systems. Joachim leads frontend architecture and ensures our applications deliver exceptional user experiences.',
    skills: [
      { icon: Code2, label: 'Frontend Architecture' },
      { icon: Layers, label: 'React Ecosystem' },
      { icon: Database, label: 'Node.js APIs' },
    ],
    gradient: 'from-blue-500 to-cyan-500',
    image: '/placeholder.svg',
  },
  {
    name: 'Kevin Mranda',
    role: 'Co-Founder & Developer',
    expertise: ['Laravel', 'Golang (Backend)'],
    description: 'Backend specialist focused on building robust, high-performance systems. Kevin architects our server infrastructure and ensures our APIs can handle enterprise-scale workloads.',
    skills: [
      { icon: Database, label: 'System Design' },
      { icon: Code2, label: 'Go/Laravel' },
      { icon: Layers, label: 'API Development' },
    ],
    gradient: 'from-purple-500 to-pink-500',
    image: '/placeholder.svg',
  },
];

export default function TeamSection() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      
      <div className="container-wide relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-devhub-maroon uppercase tracking-widest mb-4 block">
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Meet the
            <span className="text-gradient-maroon"> Founders</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Engineers with a vision to build world-class technology solutions 
            from the heart of Africa.
          </p>
        </motion.div>

        {/* Founders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="card-elevated p-8 h-full hover:border-devhub-maroon/30 transition-all duration-500">
                {/* Header */}
                <div className="flex items-start gap-6 mb-6">
                  {/* Avatar */}
                  <div className="relative">
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${founder.gradient} p-0.5`}>
                      <div className="w-full h-full rounded-2xl bg-devhub-navy flex items-center justify-center overflow-hidden">
                        <span className="text-3xl font-bold text-white">
                          {founder.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-green-500 border-4 border-card" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-devhub-maroon-glow transition-colors">
                      {founder.name}
                    </h3>
                    <p className="text-devhub-maroon font-medium text-sm mb-2">
                      {founder.role}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {founder.expertise.map((exp) => (
                        <span
                          key={exp}
                          className="px-2 py-1 text-xs font-medium bg-muted/50 text-muted-foreground rounded-md"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {founder.description}
                </p>

                {/* Skills */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {founder.skills.map((skill) => (
                    <div
                      key={skill.label}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/30 hover:bg-devhub-maroon/10 transition-colors"
                    >
                      <skill.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground text-center">
                        {skill.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                  <a
                    href="#"
                    className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-all"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link
            to="/team"
            className="inline-flex items-center gap-2 text-devhub-maroon hover:text-devhub-maroon-glow font-medium transition-colors"
          >
            View Full Team Profile
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
