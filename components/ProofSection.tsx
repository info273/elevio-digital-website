import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Elevio built our e-commerce site in 3 weeks. We hit £100K in sales the first month and haven't looked back. The AI audit alone was worth more than we paid for the entire project.",
    author: "Sarah Chen",
    position: "Founder",
    company: "TechStyle Co.",
    metric: "+180% revenue in 90 days"
  },
  {
    quote: "Their social media strategy transformed our brand presence. We went from 2K to 50K engaged followers in 6 months, and our conversion rate tripled. Absolute game-changer.",
    author: "Marcus Rodriguez",
    position: "CEO",
    company: "FitFlow Apps",
    metric: "47% engagement rate"
  },
  {
    quote: "We tried 3 other agencies before Elevio. None came close. They delivered a high-performance site that ranks #1 for all our target keywords and converts like crazy.",
    author: "Jennifer Park",
    position: "Marketing Director",
    company: "CloudSync Solutions",
    metric: "#1 Google rankings"
  }
];

export const ProofSection: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-32 bg-[#030712] relative overflow-hidden border-y border-neon-cyan/10">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-5"></div>
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-neon-cyan/5 rounded-full blur-[150px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter">
              PROVEN <span className="text-neon-cyan text-glow">RESULTS</span>
            </h2>
            <div className="h-1 w-24 bg-neon-blue mx-auto mb-6"></div>
            <p className="text-blue-200/60 text-lg font-light">
              Real businesses. Real growth.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Metrics Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Metric 1: Total Revenue */}
            <div className="hud-border p-8 bg-black/40 backdrop-blur-sm relative group hover:bg-neon-cyan/5 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-cyan via-neon-cyan/50 to-transparent"></div>
              <div className="flex items-center gap-6">
                <div className="p-4 bg-neon-cyan/10 border border-neon-cyan/30 relative">
                  <div className="absolute -inset-1 bg-neon-cyan/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <DollarSign className="w-8 h-8 text-neon-cyan relative z-10" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-neon-cyan/70 mb-2 font-bold">Total Revenue Generated</p>
                  <p className="text-4xl md:text-5xl font-display font-bold text-white">£12.4M+</p>
                </div>
              </div>
            </div>

            {/* Metric 2: Projects Delivered */}
            <div className="hud-border p-8 bg-black/40 backdrop-blur-sm relative group hover:bg-neon-blue/5 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-blue via-neon-blue/50 to-transparent"></div>
              <div className="flex items-center gap-6">
                <div className="p-4 bg-neon-blue/10 border border-neon-blue/30 relative">
                  <div className="absolute -inset-1 bg-neon-blue/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Users className="w-8 h-8 text-neon-blue relative z-10" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-neon-blue/70 mb-2 font-bold">Projects Delivered</p>
                  <p className="text-4xl md:text-5xl font-display font-bold text-white">500+</p>
                </div>
              </div>
            </div>

            {/* Metric 3: Average ROI */}
            <div className="hud-border p-8 bg-black/40 backdrop-blur-sm relative group hover:bg-neon-cyan/5 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-cyan via-neon-cyan/50 to-transparent"></div>
              <div className="flex items-center gap-6">
                <div className="p-4 bg-neon-cyan/10 border border-neon-cyan/30 relative">
                  <div className="absolute -inset-1 bg-neon-cyan/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <TrendingUp className="w-8 h-8 text-neon-cyan relative z-10" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-neon-cyan/70 mb-2 font-bold">Average Client ROI</p>
                  <p className="text-4xl md:text-5xl font-display font-bold text-white">3.2x</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Testimonial Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-panel p-8 md:p-10 border border-neon-cyan/20 relative">
              {/* HUD Corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-neon-cyan"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-neon-cyan"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-neon-cyan"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-neon-cyan"></div>

              {/* Testimonial Content */}
              <div className="mb-8">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan mb-6">
                    {testimonials[currentTestimonial].metric}
                  </span>
                </div>

                <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 font-light italic">
                  "{testimonials[currentTestimonial].quote}"
                </p>

                <div className="border-t border-white/10 pt-6">
                  <p className="text-white font-display font-bold text-lg mb-1">
                    {testimonials[currentTestimonial].author}
                  </p>
                  <p className="text-neon-cyan text-sm font-mono">
                    {testimonials[currentTestimonial].position} @ {testimonials[currentTestimonial].company}
                  </p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 transition-all duration-300 ${
                        index === currentTestimonial
                          ? 'bg-neon-cyan w-8'
                          : 'bg-gray-600 hover:bg-gray-500'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 border border-white/10 hover:border-neon-cyan hover:bg-neon-cyan/10 text-gray-400 hover:text-neon-cyan transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 border border-white/10 hover:border-neon-cyan hover:bg-neon-cyan/10 text-gray-400 hover:text-neon-cyan transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
