import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
// @ts-ignore
import profileImg from '../assets/images/riham_professional_portrait_1782304824870.jpg';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-8 relative overflow-hidden">
      {/* Small Balanced Central Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-accent-glow/20 blur-[100px] rounded-full -z-20 animate-pulse mix-blend-screen" />
      
      {/* Backend Architecture Flow Animation */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: 0.2 
            }}
            animate={{ 
              x: [null, Math.random() * 100 + "%"],
              y: [null, Math.random() * 100 + "%"],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 20 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute"
          >
            <div className="w-24 h-24 border border-accent-glow/20 rounded-xl rotate-45 flex items-center justify-center p-4">
              <div className="w-full h-full border border-dashed border-accent-glow/10 rounded-full animate-spin-slow" />
            </div>
            <div className="absolute top-1/2 left-full w-32 h-[1px] bg-gradient-to-r from-accent-glow/20 to-transparent -translate-y-1/2" />
          </motion.div>
        ))}
      </div>

      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 md:right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent-glow/10 blur-[80px] md:blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 -left-20 md:left-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-navy-deep/20 blur-[60px] md:blur-[100px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-accent-glow font-mono text-sm tracking-widest uppercase mb-2"
          >
            SENIOR BACKEND DEVELOPER
          </motion.p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 glow-text">
            Riham <span className="text-accent-glow">.</span>
          </h1>
          <div className="mb-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              I create <span className="text-accent-glow underline decoration-accent-glow/30 underline-offset-8">solutions</span> <br />
              for my clients.
            </h2>
          </div>
          <p className="muted-text text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
            I solve complex problems with high-impact architectural solutions, focusing on reliability and long-term success.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <a 
              href="#projects"
              className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 rounded-md font-semibold transition-all shadow-lg text-center"
            >
              View Work
            </a>
            <a 
              href="#contact"
              className="border border-violet-600/50 hover:bg-violet-600/10 text-white px-8 py-3 rounded-md font-semibold transition-all text-center"
            >
              Discuss Project
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden lg:block"
        >
          <div className="w-full max-w-md mx-auto aspect-[4/5] glass-card flex items-center justify-center p-4 overflow-hidden group shadow-[0_0_40px_rgba(168,85,247,0.2)] rounded-2xl relative border-2 border-accent-glow/30">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-glow/5 to-transparent z-0" />
            <img 
              src={profileImg} 
              alt="Riham - Senior Solution Engineer" 
              className="w-full h-full object-cover rounded-xl relative z-10 transition-transform duration-700 group-hover:scale-102"
            />
            
            {/* Background elements */}
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-accent-glow/10 rounded-full blur-2xl z-0" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
