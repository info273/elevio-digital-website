import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'AI Audit', href: '#audit' },
    { name: 'Vision', href: '#vision' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-void/90 backdrop-blur-xl border-b border-neon-cyan/20 shadow-[0_0_15px_rgba(0,240,255,0.1)]' : 'bg-transparent border-b border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative">
              <div className="absolute inset-0 bg-neon-cyan blur-sm opacity-50 animate-pulse-fast"></div>
              <Zap className="relative h-8 w-8 text-white z-10" />
            </div>
            <span className="font-display font-bold text-2xl tracking-widest text-white group-hover:text-neon-cyan transition-colors">
              ELEVIO<span className="text-neon-cyan">.DIGITAL</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-display text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-neon-cyan transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-neon-cyan transition-all duration-300 group-hover:w-full box-shadow-[0_0_5px_#00f0ff]"></span>
                </a>
              ))}
              <a
                href="#booking"
                className="relative overflow-hidden group font-display text-xs uppercase tracking-[0.2em] px-6 py-2 border border-neon-cyan/50 text-neon-cyan hover:text-black transition-all duration-300"
              >
                <span className="relative z-10">Initialize</span>
                <div className="absolute inset-0 bg-neon-cyan transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
              </a>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 text-neon-cyan hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100 border-b border-neon-cyan/20' : 'max-h-0 opacity-0'} bg-void`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-display block px-3 py-2 text-base font-medium text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/10 border-l-2 border-transparent hover:border-neon-cyan"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="font-display block w-full text-center mt-4 px-5 py-3 bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan font-bold uppercase tracking-wider hover:bg-neon-cyan hover:text-black"
          >
            Initialize Project
          </a>
        </div>
      </div>
    </nav>
  );
};