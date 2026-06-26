import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import FeedbackSlider from './FeedbackSlider';

export default function Services() {
  return (
    <section id="services" className="py-24 px-8 bg-navy-deep/10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-accent-glow font-mono text-sm tracking-widest uppercase mb-4"
            >
              Solutions & Trust
            </motion.p>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 italic">Premium <span className="text-accent-glow">Services</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6 border border-white/5 group hover:border-accent-glow/20"
                >
                  <h3 className="text-xl font-bold mb-3 flex items-center justify-between">
                    {service.title}
                    <div className="w-8 h-8 rounded-full bg-accent-glow/10 flex items-center justify-center p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-full h-full bg-accent-glow rounded-full animate-ping" />
                    </div>
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-center lg:text-left"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-12 italic">What <span className="text-accent-glow">Clients Say</span></h2>
              <FeedbackSlider />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
