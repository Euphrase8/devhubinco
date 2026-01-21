import { motion } from 'framer-motion';
import { Code2, Server, Database, Cloud } from 'lucide-react';

const techStack = {
  frontend: [
    { name: 'React', level: 95 },
    { name: 'React Native', level: 90 },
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
    { name: 'MongoDB', level: 88 },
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
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

interface TechCategoryProps {
  title: string;
  technologies: { name: string; level: number }[];
  icon: React.ElementType;
}

function TechCategory({ title, technologies, icon: Icon }: TechCategoryProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-gradient-to-br from-devhub-maroon/20 to-devhub-navy/30 border border-devhub-maroon/30">
          <Icon className="w-5 h-5 text-devhub-maroon-glow" />
        </div>
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
      </div>
      
      <div className="space-y-4">
        {technologies.map((tech, index) => (
          <motion.div key={tech.name} variants={itemVariants} className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-foreground font-medium">{tech.name}</span>
              <span className="text-devhub-maroon-glow font-semibold">{tech.level}%</span>
            </div>
            <div className="h-2.5 bg-muted/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${tech.level}%` }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.2, delay: 0.1 + (index * 0.05), ease: "easeInOut" }}
                className="h-full rounded-full bg-gradient-to-r from-devhub-maroon to-devhub-white"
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
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-devhub-maroon/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-devhub-maroon/3 blur-3xl pointer-events-none" />
      
      <div className="container-wide relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto mb-20"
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
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          <TechCategory
            title="Frontend"
            technologies={techStack.frontend}
            icon={Code2}
          />
          <TechCategory
            title="Backend"
            technologies={techStack.backend}
            icon={Server}
          />
          <TechCategory
            title="Database"
            technologies={techStack.database}
            icon={Database}
          />
          <TechCategory
            title="Infrastructure"
            technologies={techStack.infrastructure}
            icon={Cloud}
          />
        </motion.div>

        {/* Tech Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mt-24 pt-16 border-t border-border/20 relative"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-devhub-maroon/30 to-transparent" />
          <p className="text-center text-sm text-devhub-maroon font-semibold mb-10 uppercase tracking-widest">
            Technologies we master
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {['React', 'Go', 'Node.js', 'PostgreSQL', 'Docker', 'Laravel', 'MongoDB', 'TypeScript'].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-6 py-3 rounded-xl bg-muted/20 border border-border/30 hover:border-devhub-maroon/30 hover:bg-devhub-maroon/5 transition-all duration-300 cursor-default"
              >
                <span className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors">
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
