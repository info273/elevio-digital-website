import React, { useState } from 'react';
import { BookingType } from '../types';
import { Send, CheckCircle, Radio } from 'lucide-react';

export const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: BookingType.WEBSITE,
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Send form data to webhook
      await fetch('https://hook.eu1.make.com/t846y6v41oq6jscj736wg93oc2jovlq1', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          type: formData.type,
          message: formData.message,
          timestamp: new Date().toISOString()
        })
      });

      // Show success message
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      // Still show success to user even if webhook fails
      setSubmitted(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <section id="booking" className="py-24 bg-void flex items-center justify-center border-t border-neon-cyan/10">
        <div className="text-center p-12 glass-panel max-w-lg mx-auto border border-neon-green/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-neon-green"></div>
          <CheckCircle className="w-20 h-20 text-neon-green mx-auto mb-6 animate-bounce" />
          <h3 className="text-3xl font-display font-bold mb-4 tracking-wider">YOU'RE ALL SET!</h3>
          <p className="text-gray-400 text-sm leading-relaxed">Check your email for calendar link + pre-call questionnaire. Talk soon!</p>
          <button onClick={() => setSubmitted(false)} className="mt-8 text-neon-green hover:text-white underline text-sm">Submit another request</button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-32 bg-void relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-void to-void opacity-50"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
             <Radio className="w-8 h-8 text-neon-cyan animate-pulse mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">
            BOOK YOUR FREE <span className="text-neon-cyan">STRATEGY CALL</span>
          </h2>
          <p className="text-blue-200/70 text-lg mb-8">15 minutes. Zero pressure. Pure value.</p>

          <div className="max-w-2xl mx-auto text-left bg-black/20 p-6 border border-neon-cyan/20 mb-8">
            <p className="text-gray-300 mb-4 font-light leading-relaxed">On this call, we'll:</p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-neon-cyan mt-1">✓</span>
                <span>Analyze your current digital presence</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-cyan mt-1">✓</span>
                <span>Identify your biggest growth opportunities</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-cyan mt-1">✓</span>
                <span>Create a custom roadmap (yours to keep, even if you don't hire us)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-neon-cyan mt-1">✓</span>
                <span>Answer any questions you have</span>
              </li>
            </ul>
            <p className="text-gray-400 text-sm mt-4 italic">No pitch, no pressure—just actionable insights you can use immediately.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative p-8 md:p-12 bg-black/40 border border-white/5 backdrop-blur-md">
           {/* Form Decorative Corners */}
           <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neon-cyan"></div>
           <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-neon-cyan"></div>
           <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-neon-cyan"></div>
           <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neon-cyan"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2 group">
              <label className="text-[10px] uppercase tracking-widest text-neon-cyan font-bold ml-1 group-hover:text-white transition-colors">Your Name</label>
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Alex Johnson"
                className="w-full bg-black/50 border-b border-white/20 p-4 text-white focus:border-neon-cyan focus:outline-none focus:bg-neon-cyan/5 transition-all font-mono text-sm placeholder-gray-700"
              />
            </div>
            <div className="space-y-2 group">
              <label className="text-[10px] uppercase tracking-widest text-neon-cyan font-bold ml-1 group-hover:text-white transition-colors">Email Address</label>
              <input
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="alex@yourcompany.com"
                className="w-full bg-black/50 border-b border-white/20 p-4 text-white focus:border-neon-cyan focus:outline-none focus:bg-neon-cyan/5 transition-all font-mono text-sm placeholder-gray-700"
              />
            </div>
          </div>

          <div className="mb-12 space-y-4">
            <label className="text-[10px] uppercase tracking-widest text-neon-cyan font-bold ml-1">I'm interested in...</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.values(BookingType).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, type })}
                  className={`p-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
                    formData.type === type
                      ? 'bg-neon-cyan/10 border-neon-cyan text-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                      : 'bg-transparent border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12 space-y-2 group">
            <label className="text-[10px] uppercase tracking-widest text-neon-cyan font-bold ml-1 group-hover:text-white transition-colors">Tell us about your business and goals</label>
            <textarea
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="We're a [industry] company looking to [goal]..."
              className="w-full bg-black/50 border-b border-white/20 p-4 text-white focus:border-neon-cyan focus:outline-none focus:bg-neon-cyan/5 transition-all resize-none font-mono text-sm placeholder-gray-700"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full group relative px-8 py-5 bg-neon-cyan text-black font-display font-bold text-lg uppercase tracking-[0.2em] overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              Book Free Strategy Call <Send className="w-5 h-5" />
            </span>
            <div className="absolute inset-0 h-full w-full bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-in-out"></div>
          </button>
        </form>
      </div>
    </section>
  );
};