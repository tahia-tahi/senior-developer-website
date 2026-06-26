import { motion } from 'motion/react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-8 bg-navy-deep/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 italic">Featured <span className="text-accent-glow">Projects</span></h2>
            <p className="text-text-muted max-w-xl">Curated selection of my latest work, highlighting problem-solving and technical implementation.</p>
          </div>
          <button className="text-accent-glow hover:underline text-sm font-medium">View All Works</button>
        </div>

        <div className="space-y-24">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2 group relative">
                <div className="rounded-2xl overflow-hidden glass shadow-2xl">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy-dark/40 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="p-2 glass rounded-full hover:bg-white/10"><Github className="w-4 h-4" /></button>
                  <button className="p-2 glass rounded-full hover:bg-white/10"><ExternalLink className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 bg-violet-500 rounded-full"></span>
                    {project.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] bg-violet-500/20 text-violet-300 px-2 py-1 rounded">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-accent-glow text-[10px] font-bold uppercase mb-1 tracking-wider">// PROBLEM</p>
                    <p className="muted-text text-xs">{project.problem}</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-accent-glow text-[10px] font-bold uppercase mb-1 tracking-wider">// SOLUTION</p>
                    <p className="muted-text text-xs">{project.solution}</p>
                  </div>
                  <div className="px-4 py-2 border-l-2 border-accent-glow italic">
                    <p className="text-white text-xs leading-relaxed font-mono">Impact: {project.impact}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
