import { motion } from 'motion/react';
import { Activity, Database, BarChart3, Clock } from 'lucide-react';

const stats = [
  {
    label: "Process Automation",
    value: "94%",
    detail: "+12% efficiency boost",
    icon: Activity,
    color: "#2EA6D6"
  },
  {
    label: "Data Throughput",
    value: "2.4 TB/s",
    detail: "Real-time sync active",
    icon: Database,
    color: "#4FD1E8"
  },
  {
    label: "ROI Acceleration",
    value: "4.8x",
    detail: "Average yield vs cost",
    icon: BarChart3,
    color: "#7FE3F2"
  },
  {
    label: "Uptime Reliability",
    value: "99.999%",
    detail: "Enterprise SLA",
    icon: Clock,
    color: "#A6F0FF"
  }
];

export default function Stats() {
  return (
    <section className="pt-10 pb-20 bg-[#0B0F1A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative overflow-hidden group"
            >
              <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl relative z-10 hover:bg-white/[0.04] transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
                  >
                    <stat.icon size={20} />
                  </div>
                  <div className="h-[1px] flex-grow mx-4 bg-white/5" />
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-4xl font-black text-white mb-2 tracking-tighter"
                >
                  {stat.value}
                </motion.div>
                
                <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
                  {stat.label}
                </div>
                
                <div className="flex items-center gap-2 text-[10px] font-mono text-secondary">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                  {stat.detail}
                </div>
              </div>
              
              {/* Decorative background glow */}
              <div 
                className="absolute -bottom-10 -right-10 w-32 h-32 blur-[60px] opacity-10 rounded-full"
                style={{ backgroundColor: stat.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
