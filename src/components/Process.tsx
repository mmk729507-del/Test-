import { motion } from 'motion/react';
import { Search, PenTool, Code, Zap, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description: "Deep dive into your operational bottlenecks and data landscape.",
    color: "#2EA6D6"
  },
  {
    icon: PenTool,
    title: "Architecture",
    description: "Designing custom AI frameworks tailored to your specific scale.",
    color: "#4FD1E8"
  },
  {
    icon: Code,
    title: "Development",
    description: "Agile engineering of high-performance intelligence systems.",
    color: "#7FE3F2"
  },
  {
    icon: Zap,
    title: "Deployment",
    description: "Seamless integration with zero-downtime operational cutover.",
    color: "#A6F0FF"
  }
];

export default function Process() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="process">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="label-mono mb-4 justify-center"
          >
            <span /> Our Methodology <span />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            From Concept to <span className="text-secondary">Scale</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-[1px] bg-white/10 -translate-y-1/2 z-0" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative z-10 group"
            >
              <div className="bg-white/[0.03] backdrop-blur-md border border-white/5 p-8 rounded-[2rem] hover:border-secondary/30 transition-all duration-500 h-full flex flex-col items-center text-center">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                  style={{ backgroundColor: `${step.color}15`, color: step.color }}
                >
                  <step.icon size={28} />
                </div>
                
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-dark border border-white/10 flex items-center justify-center text-[10px] font-mono text-white/40">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                
                {/* Visual completion check (hidden initially) */}
                <div className="mt-auto pt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="flex items-center gap-1.5 text-[10px] font-mono text-secondary uppercase tracking-widest">
                     <CheckCircle size={10} />
                     Verified State
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
