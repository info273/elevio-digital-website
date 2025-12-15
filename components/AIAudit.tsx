import React, { useState } from 'react';
import { generateDigitalAudit } from '../services/gemini';
import { AuditResult } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Loader2, Cpu, Terminal, ScanFace } from 'lucide-react';

export const AIAudit: React.FC = () => {
  const [input, setInput] = useState('Digital marketing agency helping small businesses grow their online presence through web design and social media management');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);

  const handleAudit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await generateDigitalAudit(input);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="audit" className="py-32 bg-[#030712] relative overflow-hidden border-y border-neon-cyan/10">
       {/* Decorative Elements */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon-blue/5 to-transparent pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-neon-cyan/30 mb-6 bg-neon-cyan/5">
              <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-neon-cyan font-bold">Free AI Audit - 60 Seconds</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
              SEE YOUR GROWTH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-blue-600">POTENTIAL</span>
            </h2>
            <p className="text-lg text-neon-cyan font-display mb-6">IN 60 SECONDS</p>
            <p className="text-gray-400 mb-10 text-lg font-light leading-relaxed">
              Enter your business info below. Our AI analyzes your industry, competitors, and market position to show exactly where you're losing customers—and how to fix it. Takes 60 seconds, 100% free, no email required.
            </p>

            <div className="space-y-6">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-cyan to-blue-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-black border border-white/10 p-1">
                  <Terminal className="text-neon-cyan w-6 h-6 ml-3 mr-2" />
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe your business (e.g., 'Online fitness coaching for busy professionals')..."
                    className="w-full bg-transparent border-none py-4 px-2 text-white placeholder-gray-600 focus:outline-none focus:ring-0 font-mono text-sm tracking-wider"
                  />
                </div>
              </div>
              
              <button
                onClick={handleAudit}
                disabled={loading}
                className="w-full py-5 bg-neon-blue/10 border border-neon-blue hover:bg-neon-blue hover:text-white text-neon-blue font-display font-bold uppercase tracking-[0.2em] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-3 text-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5" /> PROCESSING...
                  </>
                ) : (
                  <>
                    <ScanFace className="w-5 h-5" /> RUN DIAGNOSTIC
                  </>
                )}
              </button>
            </div>

            {result && (
              <div className="mt-8 p-6 bg-neon-cyan/5 border-l-2 border-neon-cyan animate-fade-in relative">
                <div className="absolute top-0 right-0 p-2 opacity-50">
                  <Cpu className="w-4 h-4 text-neon-cyan" />
                </div>
                <h4 className="text-neon-cyan font-mono text-xs uppercase mb-3 tracking-widest">Analysis Complete</h4>
                <p className="text-gray-300 leading-relaxed font-light text-sm md:text-base border-t border-dashed border-white/10 pt-3">
                  <span className="text-neon-blue mr-2">{'>>'}  </span>
                  {result.analysis}
                </p>

                {/* Post-Audit CTA */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-white mb-4 font-bold text-lg">Want a detailed growth roadmap?</p>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Book a free 15-minute strategy call. We'll analyze your specific situation and show you exactly how to fix these gaps (no pitch, no pressure).
                  </p>
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-neon-cyan text-black font-bold uppercase text-sm hover:bg-white transition-colors"
                  >
                    Book Free Strategy Call →
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="h-[400px] lg:h-[500px] w-full flex items-center justify-center glass-panel p-4 relative border border-neon-cyan/20">
             {/* HUD corners for chart */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-neon-cyan"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-neon-cyan"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-neon-cyan"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-neon-cyan"></div>

            {!result ? (
              <div className="text-center opacity-40">
                <div className="relative w-32 h-32 mx-auto mb-6 flex items-center justify-center">
                  <div className="absolute inset-0 border border-neon-cyan/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute inset-4 border border-dashed border-neon-cyan/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                  <Radar className="w-12 h-12 text-neon-cyan" />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-cyan">Awaiting Input Data Stream</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.scores}>
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: '#00f0ff', fontSize: 10, fontFamily: 'Space Grotesk', textTransform: 'uppercase', letterSpacing: '1px' }} 
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Potential"
                    dataKey="A"
                    stroke="#00f0ff"
                    strokeWidth={2}
                    fill="#00f0ff"
                    fillOpacity={0.2}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020617', border: '1px solid #00f0ff', color: '#fff' }}
                    itemStyle={{ color: '#00f0ff', fontFamily: 'monospace' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};