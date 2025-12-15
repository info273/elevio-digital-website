import React from 'react';
import { Phone, Zap, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "FREE STRATEGY CALL",
    duration: "15 minutes",
    description: "We analyze your business goals",
    benefits: [
      "We analyze your business goals",
      "Identify your biggest opportunities",
      "Create a custom growth roadmap",
      "Zero pressure, just value"
    ]
  },
  {
    number: "02",
    icon: Zap,
    title: "RAPID EXECUTION",
    duration: "2-4 weeks",
    description: "Design & build your solution",
    benefits: [
      "Design & build your solution",
      "AI-optimized for your industry",
      "Weekly progress updates",
      "Launch-ready in weeks, not months"
    ]
  },
  {
    number: "03",
    icon: BarChart3,
    title: "CONTINUOUS GROWTH",
    duration: "Ongoing",
    description: "Real-time performance tracking",
    benefits: [
      "Real-time performance tracking",
      "Monthly optimization",
      "Proven strategies that scale",
      "ROI-focused improvements"
    ]
  }
];

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-32 bg-void relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-10"></div>
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[150px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter">
              YOUR PATH TO <span className="text-neon-cyan text-glow">GROWTH</span>
            </h2>
            <div className="h-1 w-24 bg-neon-blue mx-auto mb-6"></div>
            <p className="text-blue-200/60 text-lg font-light">
              Simple. Fast. Proven.
            </p>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-0 w-full h-[2px] bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-cyan opacity-30"></div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="hud-border p-8 bg-black/60 backdrop-blur-sm relative group hover:-translate-y-2 transition-all duration-500">
                  {/* Step Number Badge */}
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 flex items-center justify-center bg-neon-cyan border-4 border-void font-display font-bold text-black text-xl">
                    {step.number}
                  </div>

                  {/* Connecting Node (Desktop) */}
                  <div className="hidden lg:block absolute top-[88px] left-1/2 transform -translate-x-1/2 w-4 h-4 bg-neon-cyan border-4 border-void rounded-full z-10"></div>

                  {/* Icon */}
                  <div className="flex justify-center mb-6 mt-4">
                    <div className="relative inline-block">
                      <div className="absolute -inset-3 bg-neon-cyan/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative p-5 bg-neon-cyan/10 border border-neon-cyan/30">
                        <step.icon className="w-10 h-10 text-neon-cyan" />
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-display font-bold text-center mb-2 tracking-wide text-white group-hover:text-neon-cyan transition-colors">
                    {step.title}
                  </h3>

                  {/* Duration Badge */}
                  <div className="flex justify-center mb-6">
                    <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-neon-blue/10 border border-neon-blue/30 text-neon-blue">
                      {step.duration}
                    </span>
                  </div>

                  {/* Benefits List */}
                  <ul className="space-y-3">
                    {step.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                        <span className="text-neon-cyan mt-1 flex-shrink-0">▸</span>
                        <span className="group-hover:text-gray-300 transition-colors">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </div>

                {/* Vertical Connector (Mobile) */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <div className="w-[2px] h-8 bg-gradient-to-b from-neon-cyan to-neon-blue opacity-30"></div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA at Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-cyan text-black font-display font-bold text-sm uppercase tracking-[0.2em] hover:bg-white transition-colors"
          >
            Start Your Journey →
          </a>
        </motion.div>
      </div>
    </section>
  );
};
