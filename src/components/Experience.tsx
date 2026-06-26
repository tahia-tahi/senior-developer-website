import { motion } from 'motion/react';
import { EXPERIENCE } from '../constants';
import { cn } from '../lib/utils';
import BackgroundDecoration from './BackgroundDecoration';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-8 relative overflow-hidden">
      <BackgroundDecoration className="top-1/4 -left-32 opacity-40" size={550} />
      <BackgroundDecoration className="bottom-1/4 -right-40 scale-110" size={500} delay={1} />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 italic">Professional <span className="text-accent-glow">Timeline</span></h2>
          <p className="text-text-muted">A history of impact and growth across various technical roles.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/10" />

          {EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={cn(
                "mb-12 relative flex items-center justify-between w-full",
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              )}
            >
              {/* Spacer for desktop alignment */}
              <div className="hidden md:block w-[45%]" />
              
              {/* Dot */}
              <div className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-accent-glow glow-box z-10 shadow-[0_0_10px_rgba(168, 85, 247, 0.5)]" />

              {/* Content Card */}
              <div className="w-full md:w-[45%] pl-12 md:pl-0">
                <div className="glass p-6 accent-border transition-all">
                  <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                  <p className="text-accent-glow text-xs font-bold mb-1">{exp.company} | {exp.period}</p>
                  <p className="muted-text text-xs mt-1 leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
