import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function About() {
  const [typedCode, setTypedCode] = useState('');
  
  const codeContent = `const developer = {
  profile: {
    name: "Mohammad Fakhruddin Riham",
    title: "Senior Solution Engineer",
    traits: [
      "Strategic Thinker", "Problem Solver", 
      "Growth Focused", "Continous Learner", "Adaptive"
    ]
  },
  personal: {
    hobbies: [
      "Reading", "Traveling", 
      "Football", "Photography",
      "Movies"
    ],
    vibe: "Nature Lover"
  },
  status: "Optimizing the Future"
};

function solve(problem) {
  return analyze(problem)
    .engineer()
    .deploy();
}`;

  // Code block typing effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedCode(codeContent.slice(0, index));
      index++;
      if (index > codeContent.length) clearInterval(interval);
    }, 15); // Slightly faster for longer content
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-24 px-8 bg-navy-deep/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="w-full aspect-square glass-card rotate-3 flex items-center justify-center p-8 overflow-hidden group shadow-[0_0_50px_rgba(168,85,247,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-glow/10 to-transparent z-0" />
              <pre className="text-[11px] md:text-sm font-mono text-accent-glow leading-normal select-none h-auto w-full text-left">
                {typedCode}
                <span className="inline-block w-2 h-4 bg-accent-glow animate-pulse ml-1 align-middle" />
              </pre>
              
              {/* Floating shapes */}
              <div className="absolute top-10 right-10 w-12 h-12 glass rounded-lg border-accent-glow/40 shadow-[0_0_20px_rgba(168,85,247,0.4)] animate-bounce" />
              <div className="absolute bottom-20 left-10 w-16 h-16 border border-accent-glow/30 rounded-full blur-sm" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 italic">About <span className="text-accent-glow">Me</span></h2>
            <div className="space-y-6 text-text-muted text-lg leading-relaxed">
              <p>
                I’m a passionate web developer with over 7 years of experience building modern, scalable, and user-focused applications. I specialize in WordPress, frontend development, and performance optimization.
              </p>
              <p>
                I’ve worked with clients across different industries, helping them turn ideas into impactful digital products. My philosophy revolves around architectural honesty and sustainable development.
              </p>
              <p>
                I focus on writing clean code, delivering fast-loading websites, and creating smooth user experiences that don't just look good but perform exceptionally well under high pressure.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-white font-bold text-3xl">7+</p>
                <p className="text-text-muted text-sm uppercase tracking-wider">Years Experience</p>
              </div>
              <div>
                <p className="text-white font-bold text-3xl">120+</p>
                <p className="text-text-muted text-sm uppercase tracking-wider">Projects Completed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
