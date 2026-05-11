import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Code2, Cpu, Globe } from 'lucide-react';

const codeSnippets = [
  "const mmkCore = new EnterpriseSystem({ type: 'ERP' });",
  "mmkCore.integrate('CRM', { auth: true });",
  "await mmkCore.deployToCloud('global-edge');",
  "// Building the future of digital infrastructure",
  "const solution = AI.optimize(businessProcess);",
  "System.status = 'READY_ FOR_TRANSFORMATION';"
];

export default function CodeBanner() {
  const [isHovered, setIsHovered] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [snippetIndex, setSnippetIndex] = useState(0);

  useEffect(() => {
    if (!isHovered) return;

    let currentText = '';
    let charIndex = 0;
    const targetSnippet = codeSnippets[snippetIndex];

    const typingInterval = setInterval(() => {
      if (charIndex < targetSnippet.length) {
        currentText += targetSnippet[charIndex];
        setDisplayText(currentText);
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setSnippetIndex((prev) => (prev + 1) % codeSnippets.length);
          setDisplayText('');
        }, 1500);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, [isHovered, snippetIndex]);

  return (
    <section className="relative py-24 overflow-hidden bg-dark">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-[160px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setDisplayText('');
          }}
          className="relative group cursor-pointer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Terminal Window Frame */}
          <div className="bg-navy/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-secondary/50 group-hover:shadow-[0_0_50px_rgba(46,166,214,0.2)]">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/20 group-hover:bg-red-400 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-amber-400/20 group-hover:bg-amber-400 transition-colors" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/20 group-hover:bg-emerald-400 transition-colors" />
                <span className="ml-4 font-mono text-xs text-secondary/60 tracking-wider">MMK_CORE_v2.0.exe</span>
              </div>
              <div className="flex items-center gap-4 text-white/40">
                <Terminal size={14} />
                <Globe size={14} />
              </div>
            </div>

            {/* Content Area */}
            <div className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium">
                    <Cpu size={16} className="animate-pulse" />
                    <span>Real-time System Development</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    INTELLIGENCE THAT <br />
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-accent">OPERATES AT SCALE.</span>
                  </h2>
                  <p className="text-metallic/80 text-lg max-w-md">
                    Hover to initialize our core engine and witness the logic behind the digital transformation.
                  </p>
                </div>

                <div className="relative">
                  <div className="bg-dark/50 rounded-xl p-8 font-mono text-sm md:text-base border border-white/5 h-[200px] flex flex-col relative overflow-hidden group-hover:border-secondary/30 transition-colors">
                    {/* Scanline Effect */}
                    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />
                    
                    <div className="flex items-center gap-2 mb-4 text-emerald-400/80">
                      <Code2 size={18} />
                      <span className="text-xs">SYSTEM_SHELL</span>
                    </div>

                    <div className="text-metallic/90">
                      <span className="text-secondary mr-2">$</span>
                      <AnimatePresence mode="wait">
                        {!isHovered ? (
                          <motion.span
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-white/30 italic"
                          >
                            awaiting_connection...
                          </motion.span>
                        ) : (
                          <motion.span
                            key="active"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-emerald-400"
                          >
                            {displayText}
                            <motion.span
                              animate={{ opacity: [1, 0] }}
                              transition={{ repeat: Infinity, duration: 0.8 }}
                              className="inline-block w-2 h-4 bg-emerald-400 ml-1 translate-y-0.5"
                            />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Matrix-like decorative elements */}
                    <div className="absolute bottom-4 right-4 opacity-10">
                      <div className="text-[10px] text-secondary">
                        CPU_LOAD: 12%<br />
                        MEM_SWAP: OK<br />
                        TRANS: SECURE
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Corner Accents */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-secondary/20 group-hover:border-secondary transition-colors" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-secondary/20 group-hover:border-secondary transition-colors" />
        </motion.div>
      </div>
    </section>
  );
}
