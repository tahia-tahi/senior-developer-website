import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { NAV_LINKS } from '../constants';
import { cn } from '../lib/utils';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:block">
        <div className="flex flex-col gap-6 p-4 glass rounded-full border border-white/10 shadow-2xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onMouseEnter={() => setHoveredLink(link.name)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative group nav-item"
            >
              <link.icon className={cn(
                "w-5 h-5 transition-colors duration-300",
                hoveredLink === link.name ? "text-accent-glow" : "text-text-muted"
              )} />
              
              <AnimatePresence>
                {hoveredLink === link.name && (
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="absolute right-12 top-1/2 -translate-y-1/2 px-3 py-1 glass rounded-md text-xs font-medium whitespace-nowrap text-white border border-white/20"
                  >
                    {link.name}
                  </motion.span>
                )}
              </AnimatePresence>
              
              <div className="absolute inset-0 rounded-full group-hover:shadow-[0_0_15px_rgba(77,163,255,0.4)] transition-shadow duration-300" />
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Toggle Button */}
      <button 
        onClick={toggleMobileMenu}
        className="fixed top-6 right-6 z-[60] md:hidden w-12 h-12 glass rounded-full flex items-center justify-center border border-white/10 shadow-xl"
        aria-label="Toggle Menu"
      >
        <AnimatePresence mode="wait">
          {isMobileMenuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6 text-accent-glow" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <Menu className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[55] md:hidden bg-navy-dark px-8 py-24 flex flex-col justify-center gap-8"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
            
            <div className="flex flex-col gap-8 relative z-10">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center group-hover:bg-accent-glow/20 transition-all">
                    <link.icon className="w-5 h-5 text-accent-glow" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-lg font-bold font-mono text-white uppercase tracking-wider">{link.name}</p>
                    <p className="text-text-muted text-[10px] uppercase tracking-widest leading-none">View {link.name}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-20 pt-8 border-t border-white/5 text-center"
            >
              <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted">
                &copy; {new Date().getFullYear()} Riham. All Rights Reserved.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
