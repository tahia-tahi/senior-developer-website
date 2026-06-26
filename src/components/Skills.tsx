import { motion } from 'motion/react';
import { 
  Atom, 
  Code2, 
  Server, 
  Database, 
  Globe, 
  Zap, 
  Layout, 
  Layers, 
  Cloud, 
  Flame, 
  Wind, 
  Send, 
  Boxes 
} from 'lucide-react';
import BackgroundDecoration from './BackgroundDecoration';

const FULL_STACK_SKILLS = [
  { name: "React", Icon: Atom, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", Icon: Zap, color: "#F8FAFC", category: "Framework" },
  { name: "Node.js", Icon: Server, color: "#339933", category: "Backend" },
  { name: "Express.js", Icon: Code2, color: "#F8FAFC", category: "Backend" },
  { name: "MongoDB", Icon: Database, color: "#47A248", category: "Database" },
  { name: "JavaScript", Icon: Layers, color: "#F7DF1E", category: "Core" },
  { name: "Angular", Icon: Boxes, color: "#DD0031", category: "Frontend" },
  { name: "Firebase", Icon: Flame, color: "#FFCA28", category: "Backend" },
];

const WORDPRESS_SKILLS = [
  { name: "WordPress CMS", Icon: Globe, color: "#21759B", category: "CMS" },
  { name: "Theme Dev", Icon: Layout, color: "#A855F7", category: "WP Core" },
  { name: "Plugin Dev", Icon: Boxes, color: "#A855F7", category: "WP Core" },
  { name: "WooCommerce", Icon: Zap, color: "#96588A", category: "E-commerce" },
];

const TOOLS_SKILLS = [
  { name: "Vercel", Icon: Zap, color: "#F8FAFC", category: "Deploy" },
  { name: "Netlify", Icon: Wind, color: "#00C7B7", category: "Deploy" },
  { name: "Postman", Icon: Send, color: "#FF6C37", category: "API Tools" },
  { name: "HTML5/CSS3", Icon: Layout, color: "#E34F26", category: "Core" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-8 relative overflow-hidden">
      <BackgroundDecoration className="-top-20 -left-20" size={500} />
      <BackgroundDecoration className="-bottom-32 -right-20 opacity-40 scale-90" size={600} delay={3} />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent-glow font-mono text-sm tracking-widest uppercase mb-4"
          >
            Capabilities
          </motion.p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">Technical <span className="text-accent-glow">Expertise</span></h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            A comprehensive toolset engineered for scalability, performance, and impact across the full stack and WordPress ecosystems.
          </p>
        </div>

        <div className="space-y-20">
          {/* Full Stack Section */}
          <div>
            <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-accent-glow/50"></span>
              Fullstack Architecture
              <span className="text-accent-glow/50 text-xs font-mono font-normal tracking-widest uppercase ml-4">Modern Stack</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {FULL_STACK_SKILLS.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </div>

          {/* WordPress & CMS Section */}
          <div>
            <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-accent-glow/50"></span>
              WordPress Ecosystem
              <span className="text-accent-glow/50 text-xs font-mono font-normal tracking-widest uppercase ml-4">Custom Solutions</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {WORDPRESS_SKILLS.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index + 8} />
              ))}
            </div>
          </div>

          {/* Deployment & Tools */}
          <div>
            <h3 className="text-lg font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-accent-glow/50"></span>
              Deployment & Tools
              <span className="text-accent-glow/50 text-xs font-mono font-normal tracking-widest uppercase ml-4">Environment</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {TOOLS_SKILLS.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index + 12} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  key?: string;
  skill: {
    name: string;
    Icon: any;
    color: string;
    category: string;
  };
  index: number;
}

function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ 
        y: -5,
        boxShadow: `0 0 30px ${skill.color}33`,
        borderColor: `${skill.color}44`
      }}
      className="glass-card p-6 flex flex-col items-center justify-center text-center group cursor-default border-white/5 transition-all duration-300 relative overflow-hidden"
    >
      <div 
        className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ background: `linear-gradient(to bottom right, ${skill.color}22, transparent)` }}
      />
      
      <div 
        className="mb-4 p-4 rounded-xl bg-navy-deep/50 border border-white/5 group-hover:border-accent-glow/20 group-hover:scale-110 transition-all duration-300 relative z-10"
        style={{ 
          color: skill.color,
          filter: `drop-shadow(0 0 8px ${skill.color})`
        }}
      >
        <skill.Icon size={28} className="group-hover:animate-pulse" />
      </div>
      
      <div className="relative z-10">
        <h4 
          className="text-sm font-bold text-white mb-1 transition-all duration-300 group-hover:text-white"
          style={{ textShadow: '0 0 10px transparent' }}
        >
          {skill.name}
        </h4>
        <p className="text-[10px] text-accent-glow font-mono uppercase tracking-tighter opacity-70 group-hover:opacity-100">
          {skill.category}
        </p>
      </div>

      <div 
        className="absolute bottom-0 left-0 w-full h-[2px] scale-x-0 group-hover:scale-x-full transition-transform duration-500"
        style={{ background: `linear-gradient(to right, transparent, ${skill.color}, transparent)` }}
      />
      
      {/* Subtle corner glow */}
      <div 
        className="absolute -top-4 -right-4 w-12 h-12 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{ backgroundColor: skill.color }}
      />
    </motion.div>
  );
}
