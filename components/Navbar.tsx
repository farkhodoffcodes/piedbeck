import React from 'react';
import { audioService } from '../services/audioService';

const Navbar: React.FC = () => {
  const navItems = ['WORKS', 'SERVICES', 'ABOUT'];

  return (
    <nav className="w-full px-6 py-6 flex justify-between items-center relative z-40">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-chunky tracking-tighter text-white">
          PIEDECK
        </h1>
        <span className="hidden md:block text-xs font-mono text-gray-400 ml-4">
           - PRESENTATION WEBSITE DESIGN
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 bg-brand-bg/80 backdrop-blur-sm rounded-full px-6 py-2 border border-white/10">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onMouseEnter={() => audioService.playHoverSound()}
            onClick={() => audioService.playClickSound()}
            className="text-xs font-bold tracking-wider text-gray-300 hover:text-brand-orange transition-colors"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="text-right">
         <p className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">
           Based YKC - Indonesia
         </p>
      </div>
    </nav>
  );
};

export default Navbar;