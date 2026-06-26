import { motion } from 'motion/react';
import { Mail, Send, Github, Linkedin, Globe } from 'lucide-react';
import { useState, FormEvent } from 'react';
import BackgroundDecoration from './BackgroundDecoration';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      const result = await resp.json();
      if (result.success) {
        setStatus('success');
        setMessage(result.message);
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error();
      }
    } catch (err) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 px-8 relative overflow-hidden">
      <BackgroundDecoration className="top-1/4 -left-40 opacity-50" size={450} delay={4} />
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 italic text-white">Let's <span className="text-accent-glow">Collaborate</span></h2>
            <p className="muted-text text-lg mb-12 max-w-md">
              Have a visionary project in mind? Let’s bring your digital dreams to life with precision and craft.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 glass flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-accent-glow/20">
                  <Mail className="w-6 h-6 text-accent-glow" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-accent-glow font-bold mb-1">Email Me</p>
                  <p className="text-white text-xl">mdrihamctg@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-4 pt-8">
                {[
                  { icon: Github, label: 'GitHub' },
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Globe, label: 'Fiverr' }
                ].map((social) => (
                  <button key={social.label} className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-accent-glow hover:text-navy-dark transition-all group shadow-lg">
                    <social.icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-accent-glow">Name</label>
                  <input 
                    name="name" 
                    required 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-navy-dark/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent-glow/50 transition-all text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-accent-glow">Email</label>
                  <input 
                    name="email" 
                    required 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-navy-dark/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent-glow/50 transition-all text-white placeholder:text-white/20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-accent-glow">Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows={5} 
                  placeholder="Tell me about your project..." 
                  className="w-full bg-navy-dark/50 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-accent-glow/50 transition-all text-white placeholder:text-white/20 resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full py-4 glass font-bold flex items-center justify-center gap-3 hover:bg-accent-glow hover:text-navy-dark transition-all disabled:opacity-50"
              >
                {status === 'loading' ? 'Encrypting & Sending...' : (
                  <>Send Message <Send className="w-4 h-4" /></>
                )}
              </button>

              {status === 'success' && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm text-center">
                  {message}
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
                  {message}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
