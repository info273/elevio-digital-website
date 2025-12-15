import React from 'react';
import { Layout, Smartphone, TrendingUp, Cpu, Network, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: Layout,
    title: "High-Performance Websites",
    description: "Websites that load in under 2 seconds, convert 3x better than industry average, and rank #1 on Google. Built with Next.js for speed and SEO dominance.",
    features: ["3x Higher Conversion Rates", "#1 Google Rankings (SEO)", "Launch in 2-4 Weeks"],
    badge: "Avg. 2.8x ROI in Year 1"
  },
  {
    icon: Network,
    title: "Viral Social Media",
    description: "Turn social media into a revenue channel. We create viral content, grow engaged communities, and drive customers to your site—without feeling spammy or salesy.",
    features: ["10K+ Engaged Followers/Year", "Viral Content Strategies", "Community That Converts"],
    badge: "Avg. 47% Engagement Rate"
  },
  {
    icon: ShieldCheck,
    title: "Premium Brand Identity",
    description: "Stand out in crowded markets with a brand that commands premium pricing. Logo, colors, voice, and strategy that makes customers choose you over competitors.",
    features: ["Premium Market Positioning", "Complete Visual System", "Brand Strategy Roadmap"],
    badge: "20-40% Price Premium"
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-void relative">
      <div className="absolute inset-0 cyber-grid opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter">
            THREE WAYS WE <span className="text-neon-cyan text-glow">DRIVE GROWTH</span>
          </h2>
          <div className="h-1 w-24 bg-neon-blue mb-6"></div>
          <p className="text-blue-200/60 max-w-xl text-lg font-light leading-relaxed">
            Every service is designed to increase your revenue, strengthen your brand, and outperform competitors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="hud-border group relative p-8 bg-black/40 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan">
                  {service.badge}
                </span>
              </div>

              <div className="relative mb-8 inline-block">
                <div className="absolute -inset-2 bg-neon-cyan/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <service.icon className="relative w-12 h-12 text-neon-cyan/80 group-hover:text-neon-cyan transition-colors duration-300" />
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-neon-cyan transition-colors tracking-wide uppercase">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-8 leading-relaxed text-sm font-light">
                {service.description}
              </p>

              <div className="border-t border-white/10 pt-6">
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-xs text-gray-500 font-mono group-hover:text-neon-blue transition-colors uppercase tracking-wider">
                      <span className="w-1 h-1 bg-neon-cyan mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};