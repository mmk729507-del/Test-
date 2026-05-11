import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Terminal, Cpu, Zap, Globe, Shield } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section 
      className="relative min-h-screen flex items-center pt-32 pb-0 overflow-hidden bg-dark" 
      id="hero"
      ref={containerRef}
    >
      {/* Technical Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        
        {/* Floating Code Fragments */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] font-mono text-[10px] text-secondary overflow-hidden select-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100%", x: `${Math.random() * 100}%` }}
              animate={{ y: "-100%" }}
              transition={{ 
                duration: 20 + Math.random() * 20, 
                repeat: Infinity, 
                ease: "linear",
                delay: i * 5
              }}
              className="absolute whitespace-nowrap"
            >
              {`01011001 01101111 01110101 01110010 01000001 01001001 00100000 01010011 01111001 01110011 01110100 01100101 01101101... loading_module_0${i}`}
            </motion.div>
          ))}
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
        
        {/* Dynamic Circuit Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
          <motion.path
            d="M -100 200 L 400 200 L 450 250 L 800 250"
            fill="none"
            stroke="url(#circuit-grad)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
          />
          <defs>
            <linearGradient id="circuit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#2EA6D6" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 1200 600 L 800 600 L 750 550 L 400 550"
            fill="none"
            stroke="url(#circuit-grad)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, repeat: Infinity, repeatDelay: 0.5 }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-10 w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          <motion.div
            className="lg:col-span-7 flex flex-col gap-12"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
              >
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-[10px] font-mono text-white/60 uppercase tracking-[0.2em]">
                  System Status: Operational // v2.4.0
                </span>
              </motion.div>

              <h1 className="text-6xl md:text-[5.5rem] font-black leading-[0.9] text-white tracking-tighter">
                Engineering <span className="text-secondary">Autonomy</span> <br />
                With Custom AI
              </h1>
              
              <p className="text-lg text-slate-400 max-w-xl leading-relaxed font-medium">
                We build precision-engineered AI systems that transform complex operational workflows into seamless, autonomous processes. High-performance intelligence for modern industry.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <motion.div
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(0, 240, 255, 0.3)" }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/contact"
                  className="bg-secondary text-primary px-10 py-5 rounded-xl font-black uppercase text-sm tracking-widest shadow-2xl transition-all flex items-center gap-3"
                >
                  Initialize Project
                  <ArrowRight size={18} strokeWidth={3} />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}
              >
                <Link
                  to="/services"
                  className="text-white/60 px-10 py-5 rounded-xl font-bold border border-white/10 transition-all flex items-center gap-3"
                >
                  <Terminal size={18} />
                  Explore Solutions
                </Link>
              </motion.div>
            </div>

            {/* Technical Stats Segment */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-12 border-t border-white/5">
              {[
                { label: 'Latency', value: '< 50ms', icon: Zap },
                { label: 'Uptime', value: '99.99%', icon: Shield },
                { label: 'Nodes', value: '12k+', icon: Globe },
                { label: 'Compute', value: '8.4 PFs', icon: Cpu }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2 text-white/30">
                    <stat.icon size={12} />
                    <span className="text-[10px] font-mono uppercase tracking-widest">{stat.label}</span>
                  </div>
                  <div className="text-xl font-bold text-white font-mono">{stat.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            style={{ y: y1, opacity }}
          >
            {/* Logo Container / Creative Visual */}
            <div className="relative group">
              {/* Decorative Rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[120%] aspect-square border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute w-[110%] aspect-square border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute w-[100%] aspect-square border border-secondary/20 rounded-full animate-[spin_10s_linear_infinite]" />
              </div>

              {/* Main Visual Card */}
              <motion.div 
                className="relative bg-white/[0.01] backdrop-blur-3xl border border-white/5 rounded-[3rem] p-4 p-8 overflow-hidden"
                whileHover={{ y: -10, rotateX: 5, rotateY: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-primary/5 pointer-events-none" />
                
                {/* Logo Container */}
                <div className="relative aspect-square rounded-[2rem] overflow-hidden flex items-center justify-center bg-transparent group">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                  
                  <div className="relative z-10 p-6 flex flex-col items-center justify-center text-center">
                    <img 
                      src="https://i.postimg.cc/nrBDvcFJ/Untitled-design-(95).png" 
                      alt="MMK Solutions Tech Core" 
                      className="w-96 h-96 object-contain mix-blend-screen brightness-125 drop-shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="mt-4 px-4 py-1.5 rounded-full bg-secondary/20 backdrop-blur-md border border-secondary/30">
                      <span className="text-[10px] font-black text-secondary tracking-widest uppercase">System Core Alpha</span>
                    </div>
                  </div>
                  
                  {/* Digital Overlay */}
                  <div className="absolute inset-0 border-[1px] border-white/5 pointer-events-none rounded-[2rem]" />
                  <div className="absolute top-4 right-4 flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-secondary" />
                    <div className="w-1 h-1 rounded-full bg-secondary/40" />
                    <div className="w-1 h-1 rounded-full bg-secondary/10" />
                  </div>
                </div>

                <div className="mt-8 space-y-4 px-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Neural Encryption</span>
                    <span className="text-[10px] font-mono text-secondary uppercase tracking-widest">Active</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-secondary"
                      initial={{ width: "0%" }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 2, delay: 1 }}
                    />
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Core Engine</div>
                      <div className="text-white font-bold tracking-tight">MMK_SYSTEMS_7.0</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Hash</div>
                      <div className="text-white/60 font-mono text-[10px]">0x82...f92a</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Tech Widgets */}
              <motion.div 
                className="absolute -top-6 -right-6 bg-secondary text-primary p-4 rounded-2xl shadow-xl z-20"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-[10px] font-black uppercase tracking-tighter leading-none">Efficiency</div>
                <div className="text-2xl font-black tracking-tighter">+40%</div>
              </motion.div>

              <motion.div 
                className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl border border-white/10 p-4 rounded-2xl z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Shield size={16} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Security Level</div>
                    <div className="text-xs font-bold text-white">Tier IV Datacenter</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
