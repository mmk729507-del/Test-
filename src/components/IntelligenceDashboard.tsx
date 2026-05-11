import { motion } from 'motion/react';
import { Activity, Shield, Cpu, Zap, Globe, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';

const mockData = Array.from({ length: 20 }, (_, i) => ({
  name: i,
  value: 40 + Math.random() * 40,
  latency: 10 + Math.random() * 5
}));

export default function IntelligenceDashboard() {
  return (
    <section className="py-24 bg-[#080B14] relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
      
      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="label-mono mb-6">
              <span /> Real-time Systems <span />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Intelligence that <span className="text-secondary italic">never sleeps</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Our neural monitoring systems track billions of data points in real-time, providing our partners with sub-millisecond decision advantages and impenetrable architectural security.
            </p>

            <div className="space-y-6">
              {[
                { icon: Shield, title: "Edge Security", desc: "Active threat mitigation at the packet level." },
                { icon: Cpu, title: "Neural Processing", desc: "Distributed inference across global clusters." },
                { icon: Zap, title: "Instant Scaling", desc: "Elastic resource allocation based on predictive load." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-dark transition-all">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Mock Dashboard UI */}
            <div className="bg-[#0A0F1C] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden backdrop-blur-3xl relative group">
              <div className="absolute inset-0 technical-grid opacity-20" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-6">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                    </div>
                    <div className="h-4 w-[1px] bg-white/10" />
                    <span className="text-[10px] font-mono text-white/40 tracking-[0.2em]">CORE_SYSTEM: MMK_V7.2</span>
                  </div>
                  <div className="flex items-center gap-3 py-1.5 px-3 rounded-lg bg-secondary/10 border border-secondary/20">
                    <Activity size={12} className="text-secondary animate-pulse" />
                    <span className="text-[10px] font-mono text-secondary font-bold uppercase tracking-widest">Live Sync: 0.2ms</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 group/stat">
                    <div className="text-[10px] font-mono text-white/40 uppercase mb-2 flex justify-between">
                      Neural Load
                      <span className="text-secondary group-hover/stat:animate-pulse">Active</span>
                    </div>
                    <div className="text-2xl font-black text-white font-mono tracking-tighter">84.2%</div>
                    <div className="h-1 w-full bg-white/10 mt-4 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-secondary"
                        animate={{ width: ["40%", "92%", "78%", "84%"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 group/stat text-center">
                    <div className="text-[10px] font-mono text-white/40 uppercase mb-2">Memory Allocation</div>
                    <div className="text-2xl font-black text-secondary font-mono tracking-tighter">1.4 PB</div>
                    <div className="text-[10px] font-mono text-white/20 mt-3 truncate">OFFSET: 0x82...f92a</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 group/stat">
                    <div className="text-[10px] font-mono text-white/40 uppercase mb-2">Threat Vector</div>
                    <div className="text-2xl font-black text-white font-mono tracking-tighter">0.00%</div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-green-500 mt-3">
                      <Shield size={10} /> SECURE_STATE
                    </div>
                  </div>
                </div>

                <div className="h-56 w-full relative mb-10 group/chart">
                  <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-secondary/5 to-transparent pointer-events-none" />
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockData}>
                      <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="100%" y2="0">
                          <stop offset="0%" stopColor="#2EA6D6" stopOpacity="0.1" />
                          <stop offset="50%" stopColor="#2EA6D6" stopOpacity="1" />
                          <stop offset="100%" stopColor="#2EA6D6" stopOpacity="0.1" />
                        </linearGradient>
                      </defs>
                      <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="url(#lineGrad)" 
                        strokeWidth={4} 
                        dot={false}
                        animationDuration={5000}
                        isAnimationActive={true}
                      />
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-[#0A0F1C] border border-white/10 p-3 rounded-lg backdrop-blur-3xl shadow-2xl">
                                <p className="text-[10px] font-mono text-secondary mb-1 uppercase tracking-widest">Inference_Delta</p>
                                <p className="text-lg font-mono font-black text-white leading-none">{payload[0].value.toFixed(2)}ms</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-8 text-[10px] font-mono">
                  <div className="space-y-2">
                    <div className="flex justify-between text-white/40 border-b border-white/5 pb-1">
                      <span>PROCESS_ID</span>
                      <span>STATUS</span>
                    </div>
                    {[
                      { id: '8219', status: 'WAIT', color: 'text-yellow-500' },
                      { id: '4402', status: 'EXEC', color: 'text-green-500' },
                      { id: '0192', status: 'INIT', color: 'text-secondary' }
                    ].map((p, i) => (
                      <div key={i} className="flex justify-between items-center">
                        <span className="text-white/60">KERNEL_RT_0{p.id}</span>
                        <span className={p.color}>{p.status}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between text-white/40 border-b border-white/5 pb-1">
                      <span>DATACENTER_FEED</span>
                      <Globe size={10} />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/10 animate-spin-slow">
                        <Globe size={20} />
                      </div>
                      <div>
                        <div className="text-white font-bold leading-none mb-1">GLOBAL_MESH</div>
                        <div className="text-white/20">EDG_W1 // EDG_E2 // EDG_S1</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-24 h-24 bg-primary/20 blur-3xl rounded-full" 
            />
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/10 blur-3xl rounded-full" 
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
