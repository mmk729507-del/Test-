import { motion } from 'motion/react';
import { Target, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PhilosophyTeaser() {
  const points = [
    { 
      icon: Target, 
      label: "Precision", 
      text: "Every byte of code is engineered for maximum operational impact." 
    },
    { 
      icon: Zap, 
      label: "Velocity", 
      text: "Rapid deployment cycles that keep your enterprise ahead of the curve." 
    },
    { 
      icon: Shield, 
      label: "Security", 
      text: "Enterprise-grade protection built into the core of every solution." 
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="label-mono mb-6">
                <span /> Our Philosophy <span />
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-primary leading-none tracking-tighter mb-8">
                NOT JUST CODE. <br />
                <span className="text-secondary italic">ARCHITECTURE.</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-xl">
                We believe that digital transformation isn't about the tools—it's about the vision. At MMK Solutions, we architect success through rigorous engineering and innovative intelligence.
              </p>
              <div className="flex gap-4">
                <Link to="/about" className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                  Our Story
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-1 gap-6">
            {points.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                    <point.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">{point.label}</h3>
                    <p className="text-slate-500 text-sm">{point.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
