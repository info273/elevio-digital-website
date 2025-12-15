import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Most projects launch in 2-4 weeks. Complex builds may take 6-8 weeks. We prioritize speed without sacrificing quality—our AI-powered workflow and proven processes mean you get enterprise-level results in a fraction of the typical timeline."
  },
  {
    question: "What if I already have a website or social media presence?",
    answer: "Perfect! We can audit and optimize your existing assets or build from scratch—whatever drives the most growth. Often, strategic improvements to what you have can deliver better ROI than starting over. We'll analyze your current setup on the strategy call and recommend the best path forward."
  },
  {
    question: "Do you work with my industry?",
    answer: "Yes. We've served 500+ clients across e-commerce, SaaS, coaching, professional services, healthcare, finance, and more. Our AI-powered approach adapts to any industry—we analyze your specific market, competitors, and customer behavior to create strategies that work for your unique situation."
  },
  {
    question: "What's the investment range?",
    answer: "Projects start at £5K for high-performance websites and £2K/month for social media management. Premium packages with custom AI integration and comprehensive strategies range from £15K-50K. Book a strategy call for custom pricing tailored to your goals and budget."
  },
  {
    question: "What if I'm not ready to commit?",
    answer: "No problem! The strategy call is completely free with zero pressure to buy anything. We'll give you a detailed growth roadmap that's yours to keep and implement yourself if you want. Our goal is to provide value first—if we're the right fit, you'll know. If not, you still walk away with actionable insights."
  },
  {
    question: "How do you guarantee results?",
    answer: "We focus on measurable outcomes: conversion rates, rankings, engagement, and revenue. While we can't guarantee specific numbers (anyone who does is lying), we do guarantee our proven process, weekly progress updates, and unlimited revisions until you're 100% satisfied. Most clients see 2-3x ROI in the first year."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-32 bg-[#030712] relative overflow-hidden border-y border-neon-cyan/10">
      {/* Background Effects */}
      <div className="absolute inset-0 cyber-grid opacity-5"></div>
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter">
              COMMON <span className="text-neon-cyan text-glow">QUESTIONS</span>
            </h2>
            <div className="h-1 w-24 bg-neon-blue mx-auto mb-6"></div>
            <p className="text-blue-200/60 text-lg font-light">
              Everything you need to know before booking your call.
            </p>
          </motion.div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-neon-cyan/5 transition-colors group"
              >
                <span className="text-lg md:text-xl font-display font-bold text-white pr-8 group-hover:text-neon-cyan transition-colors">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-neon-cyan flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-neon-cyan/20 pt-6">
                      <p className="text-gray-400 leading-relaxed font-light">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16 p-8 border border-neon-cyan/20 bg-black/20"
        >
          <p className="text-gray-300 mb-6 text-lg">
            Still have questions?
          </p>
          <p className="text-gray-400 mb-8">
            Book a free strategy call and we'll answer everything specific to your situation.
          </p>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-cyan text-black font-display font-bold text-sm uppercase tracking-[0.2em] hover:bg-white transition-colors"
          >
            Book Your Free Call →
          </a>
        </motion.div>
      </div>
    </section>
  );
};
