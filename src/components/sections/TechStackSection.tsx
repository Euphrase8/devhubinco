import { motion } from 'framer-motion';
import { Code2, Server, Database, Cloud } from 'lucide-react';

const techStack = {
  frontend: [
    { name: 'React', level: 95 },
    { name: 'React Native', level: 80 },
    { name: 'TypeScript', level: 92 },
    { name: 'Next.js', level: 88 },
  ],
  backend: [
    { name: 'Node.js', level: 93 },
    { name: 'Python', level: 90 },
    { name: 'Go (Golang)', level: 88 },
    { name: 'Express.js', level: 90 },
  ],
  database: [
    { name: 'PostgreSQL', level: 92 },
    { name: 'MongoDB', level: 96 },
    { name: 'Redis', level: 85 },
    { name: 'MySQL', level: 90 },
  ],
  infrastructure: [
    { name: 'Docker', level: 90 },
    { name: 'AWS/Azure', level: 88 },
    { name: 'CI/CD', level: 85 },
    { name: 'Kubernetes', level: 82 },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

interface TechCategoryProps {
  title: string;
  icon: any;
  technologies: { name: string; level: number }[];
}

function TechCategory({ title, icon: Icon, technologies }: TechCategoryProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <Icon className="w-6 h-6 text-devhub-maroon-glow" />
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
      </div>
      <div className="space-y-6">
        {technologies.map((tech) => (
          <motion.div key={tech.name} variants={itemVariants} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-foreground font-semibold">{tech.name}</span>
              <span className="text-devhub-maroon-glow font-bold">{tech.level}%</span>
            </div>
            <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${tech.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full rounded-full bg-gradient-to-r from-devhub-maroon to-devhub-maroon-glow"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function TechStackSection() {
  return (
    <section className="section-padding bg-devhub-navy relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-devhub-maroon/5 blur-3xl pointer-events-none" />
      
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
            Technology Stack
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Powered by
            <span className="text-gradient"> Modern Technologies</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We leverage battle-tested frameworks and cutting-edge tools to build 
            robust, scalable solutions that stand the test of time.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <TechCategory
            title="Frontend"
            icon={Code2}
            technologies={techStack.frontend}
          />
          <TechCategory
            title="Backend"
            icon={Server}
            technologies={techStack.backend}
          />
          <TechCategory
            title="Database"
            icon={Database}
            technologies={techStack.database}
          />
          <TechCategory
            title="Infrastructure"
            icon={Cloud}
            technologies={techStack.infrastructure}
          />
        </div>

        {/* Tech Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 pt-16 border-t border-border/30"
        >
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-widest">
            Technologies we master
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {['React', 'Go', 'Node.js', 'PostgreSQL', 'Docker', 'Laravel', 'MongoDB', 'TypeScript'].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, borderColor: 'hsl(var(--devhub-maroon))', backgroundColor: 'hsl(var(--devhub-navy-light))' }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-8 py-3 rounded-xl bg-devhub-navy/50 border border-border/30 transition-all duration-300 cursor-default"
              >
                <span className="font-mono text-sm text-foreground">
                  {tech}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
