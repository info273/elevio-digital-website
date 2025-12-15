import React from 'react';
import { Instagram, Zap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <div className="flex items-center gap-3 mb-8 md:mb-0 group">
            <div className="p-2 border border-white/10 group-hover:border-neon-cyan transition-colors">
              <Zap className="h-5 w-5 text-neon-cyan" />
            </div>
            <span className="font-display font-bold text-xl tracking-[0.2em] text-white">
              ELEVIO<span className="text-neon-cyan">.DIGITAL</span>
            </span>
          </div>

          <div className="flex space-x-8">
            <a href="https://www.instagram.com/elevio.digital_/?hl=en" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-cyan transition-colors transform hover:scale-110 duration-200">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16 border-b border-white/5 pb-16">
          <div>
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-neon-cyan">Services</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Web Development</li>
              <li className="hover:text-white cursor-pointer transition-colors">UI/UX Design</li>
              <li className="hover:text-white cursor-pointer transition-colors">Social Intelligence</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-neon-cyan">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-neon-cyan">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Protocol</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Use</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-neon-cyan">Newsletter</h4>
             <div className="flex border-b border-white/20 pb-2">
               <input type="email" placeholder="ENTER EMAIL" className="bg-transparent border-none text-xs text-white w-full focus:outline-none placeholder-gray-700" />
               <button className="text-neon-cyan hover:text-white text-xs uppercase font-bold">Sub</button>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-700 text-[10px] uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Elevio Digital. All systems operational.</p>
          <p className="mt-2 md:mt-0">Designed in the Void</p>
        </div>
      </div>
    </footer>
  );
};