import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    content: "Riham delivered beyond expectations. The website is fast, clean, and beautifully designed. Our conversion rates have seen a significant boost.",
    author: "Alex Rivera",
    role: "CEO, Streamline Media",
    image: "https://i.pravatar.cc/150?u=alex"
  },
  {
    content: "Absolute professional. The attention to detail in the code and the UI is something rarely seen. Highly recommended for complex fullstack work.",
    author: "Sarah Chen",
    role: "Product Manager, InnovateX",
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    content: "Working with Riham was a game-changer for our architecture. The scalability and performance of the backend are world-class.",
    author: "James Wilson",
    role: "CTO, TechNova",
    image: "https://i.pravatar.cc/150?u=james"
  }
];

export default function FeedbackSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    })
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto">
      <Quote className="absolute -top-8 -left-8 w-16 h-16 text-accent-glow/10 -z-10" />
      
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 }
            }}
            className="absolute w-full"
          >
            <div className="glass p-10 rounded-[2rem] border-l-4 border-accent-glow shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-glow/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-accent-glow/10 transition-colors" />
              
              <p className="text-text-primary text-xl italic mb-10 leading-relaxed font-medium relative z-10">
                "{TESTIMONIALS[current].content}"
              </p>
              
              <div className="flex items-center gap-5 relative z-10">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent-glow/30 p-1 bg-navy-deep/50">
                    <img 
                      src={TESTIMONIALS[current].image} 
                      alt={TESTIMONIALS[current].author}
                      className="w-full h-full object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent-glow rounded-full flex items-center justify-center border-4 border-navy-dark">
                    <Quote className="w-3 h-3 text-white fill-current" />
                  </div>
                </div>
                <div>
                  <p className="font-bold text-white uppercase text-sm tracking-[0.2em]">{TESTIMONIALS[current].author}</p>
                  <p className="text-accent-glow text-xs font-mono font-medium mt-1">{TESTIMONIALS[current].role}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent-glow/10 hover:border-accent-glow/40 transition-all group"
        >
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
        
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-accent-glow' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-accent-glow/10 hover:border-accent-glow/40 transition-all group"
        >
          <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
