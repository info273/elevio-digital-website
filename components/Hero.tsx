import React from 'react';
import { Globe, Share2, Cpu, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-void">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 cyber-grid opacity-30"></div>
        <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-neon-cyan"></div>
          <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-neon-cyan font-display font-light text-glow">
            System Online v2.5
          </span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-neon-cyan"></div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-9xl font-display font-bold leading-tight tracking-tighter mb-8"
        >
          TRANSFORM VISITORS <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-blue drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            INTO CUSTOMERS
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-neon-cyan font-display font-bold mb-6 tracking-wide"
        >
          WITH AI-POWERED DESIGN
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-blue-200/60 max-w-2xl mb-8 font-light leading-relaxed tracking-wide"
        >
          We build high-performance websites and viral social strategies that drive real revenue growth.
          Get your free AI audit + personalized growth roadmap in 60 seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center max-w-2xl mb-12 text-sm md:text-base"
        >
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-neon-cyan text-xl">✓</span>
            <span>3x average conversion rates</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-neon-cyan text-xl">✓</span>
            <span>Built in 2-4 weeks, not months</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <span className="text-neon-cyan text-xl">✓</span>
            <span>AI-optimized for your industry</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto items-center justify-center"
        >
          <a
            href="#audit"
            className="group relative px-8 py-4 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-display font-bold text-sm uppercase tracking-[0.2em] overflow-hidden hover:text-black transition-colors duration-300 w-full sm:w-auto flex items-center justify-center"
          >
            <span className="relative z-10 flex items-center gap-2">
              Get Free AI Audit <ChevronRight className="w-4 h-4" />
            </span>
            <div className="absolute inset-0 bg-neon-cyan transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          </a>

          <a
            href="#services"
            className="group px-8 py-4 border border-white/10 hover:border-neon-blue bg-black/50 text-gray-300 hover:text-white font-display font-bold text-sm uppercase tracking-[0.2em] transition-all duration-300 backdrop-blur-sm w-full sm:w-auto flex items-center justify-center"
          >
            See Our Services
          </a>
        </motion.div>

        {/* Floating HUD Elements */}
        <div className="absolute top-1/2 -left-32 hidden lg:block animate-float">
          <div className="glass-panel p-4 pr-8 border-l-4 border-l-neon-cyan flex items-center gap-4 clip-path-polygon">
            <div className="p-3 bg-neon-cyan/10 rounded-sm border border-neon-cyan/30">
              <Globe className="text-neon-cyan w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-neon-cyan/70 uppercase tracking-widest mb-1">Projects Delivered</p>
              <p className="text-xl font-bold font-display text-white">500+</p>
            </div>
          </div>
        </div>

        <div className="absolute top-2/3 -right-20 hidden lg:block animate-float" style={{ animationDelay: '2s' }}>
          <div className="glass-panel p-4 pr-8 border-r-4 border-r-neon-blue flex items-center gap-4">
            <div className="p-3 bg-neon-blue/10 rounded-sm border border-neon-blue/30">
              <Cpu className="text-neon-blue w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-neon-blue/70 uppercase tracking-widest mb-1">Average ROI</p>
              <p className="text-xl font-bold font-display text-white">3.2x</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-void to-transparent"></div>
    </section>
  );
};