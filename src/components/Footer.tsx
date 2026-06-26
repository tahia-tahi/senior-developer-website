import { NAV_LINKS } from '../constants';

export default function Footer() {
  return (
    <footer className="py-12 px-8 border-t border-white/5 bg-navy-dark">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 muted-text text-[10px] uppercase tracking-widest font-bold">
        <p>&copy; {new Date().getFullYear()} Riham. All rights reserved.</p>
        
        <div className="flex flex-wrap gap-8 justify-center">
          {NAV_LINKS.map(link => (
            <a key={link.name} href={link.href} className="hover:text-accent-glow transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex gap-4">
          <p className="border-r border-white/10 pr-4 italic normal-case font-medium text-xs">Built with Clean Code.</p>
        </div>
      </div>
    </footer>
  );
}
