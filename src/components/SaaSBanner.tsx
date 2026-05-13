import React from 'react';
import { motion } from 'motion/react';
import { Layers, Rocket, Shield, Zap, Globe, Cpu } from 'lucide-react';

const TypedCode = ({ phrases }: { phrases: string[] }) => {
  const [displayText, setDisplayText] = React.useState<string[]>(phrases.map(() => ""));
  const [isHovered, setIsHovered] = React.useState(false);
  const [activeLine, setActiveLine] = React.useState(0);

  React.useEffect(() => {
    if (!isHovered) {
      setDisplayText(phrases.map(() => ""));
      setActiveLine(0);
      return;
    }

    let line = 0;
    let char = 0;
    const interval = setInterval(() => {
      if (line >= phrases.length) {
        clearInterval(interval);
        return;
      }

      const currentPhrase = phrases[line];
      if (char <= currentPhrase.length) {
        setDisplayText(prev => {
          const next = [...prev];
          next[line] = currentPhrase.slice(0, char);
          return next;
        });
        char++;
      } else {
        line++;
        char = 0;
        setActiveLine(line);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isHovered, phrases]);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="font-mono text-[8px] text-white/40 space-y-1 flex-1 cursor-crosshair mt-4"
    >
      {displayText.map((text, i) => (
        <div key={i} className={i === phrases.length - 1 ? "text-secondary" : ""}>
          {text}{isHovered && activeLine === i && <span className="animate-pulse">_</span>}
        </div>
      ))}
      {!isHovered && (
        <motion.div 
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="italic text-white/20"
        >
          // HOVER_FOR_SOURCE_INJECTION
        </motion.div>
      )}
    </div>
  );
};

export default function SaaSBanner() {
  const features = [
    { icon: Zap, label: "Low Latency" },
    { icon: Shield, label: "Enterprise Security" },
    { icon: Globe, label: "Global Scale" },
    { icon: Cpu, label: "AI Optimized" }
  ];

  const codePhrases = [
    "DEPLOYING_NAMESPACE: ENTERPRISE_PROD",
    "CONNECTING_DB_CLUSTER_US_WEST_1... OK",
    "SSL_READY_V2... SUCCESS",
    "MONITORING_ACTIVE_LOAD: 0.04ms"
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-navy">
      {/* Background Architectural Pulse */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square bg-[radial-gradient(circle_at_center,rgba(46,166,214,0.05)_0%,transparent_70%)]" />
        <div className="absolute inset-0 technical-grid opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-[3rem] p-12 md:p-20 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
            <Layers size={300} className="text-secondary -rotate-12 translate-x-20" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="label-mono">
                <span className="w-12 h-[1px] bg-secondary" />
                Next-Gen SaaS Architecture
              </div>
              
              <h2 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter">
                Software built for <br/>
                <span className="text-secondary italic">Hyper-Scale.</span>
              </h2>

              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                We engineer custom SaaS ecosystems that don't just run—they evolve. From autonomous backend layers to high-conversion interfaces, we build the foundation for the next decade of digital dominance.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-[10px] font-mono text-white/40 uppercase tracking-widest">
                    <f.icon size={12} className="text-secondary" />
                    {f.label}
                  </div>
                ))}
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-secondary text-white py-4 px-10 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-secondary/20 hover:shadow-secondary/40 transition-all flex items-center justify-center gap-3"
                >
                  Request Architecture Audit
                  <Rocket size={18} />
                </motion.button>
              </div>
            </div>

            <div className="relative">
              {/* Abstract SaaS Visualizer */}
              <div className="relative aspect-square md:aspect-video rounded-3xl bg-dark/50 border border-white/10 p-2 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 technical-grid opacity-10" />
                
                {/* Simulated Dashboard UI bits */}
                <div className="absolute inset-4 space-y-4">
                  <div className="h-2 w-1/3 bg-white/10 rounded-full" />
                  <div className="grid grid-cols-3 gap-4">
                    <motion.div 
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="h-12 bg-secondary/20 rounded-xl border border-secondary/20" 
                    />
                    <div className="h-12 bg-white/5 rounded-xl border border-white/5" />
                    <div className="h-12 bg-white/5 rounded-xl border border-white/5" />
                  </div>
                  <div className="flex-1 bg-white/5 rounded-2xl border border-white/5 p-6 relative overflow-hidden h-[180px]">
                    <div className="flex gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500">
                        <Zap size={14} />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                        <div className="h-1.5 w-1/4 bg-white/5 rounded-full" />
                      </div>
                    </div>
                    {/* Simulated code / data stream */}
                    <TypedCode phrases={codePhrases} />
                  </div>
                </div>

                <div className="absolute bottom-8 right-8 bg-secondary px-6 py-3 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform">
                  <span className="text-white text-xs font-black uppercase tracking-wider">99.99% Uptime SLA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
