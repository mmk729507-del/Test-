import { motion } from 'motion/react';
import { Cpu, Zap, Layers, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    { 
      icon: <Cpu className="text-secondary" size={24} />, 
      title: "Custom-built AI Systems", 
      desc: "Architected specifically for your business logic and data." 
    },
    { 
      icon: <Zap className="text-secondary" size={24} />, 
      title: "Business Automation", 
      desc: "Remove bottlenecks and human error with intelligent workflows." 
    },
    { 
      icon: <Layers className="text-secondary" size={24} />, 
      title: "Scalable Digital Solutions", 
      desc: "Future-proof infrastructure that grows alongside your success." 
    },
  ];

  return (
    <section className="py-24 bg-dark" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-video bg-navy rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://i.postimg.cc/mDbVCwgt/Untitled-design-(96).png" 
                alt="MMK Solutions Digital Transformation" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Expertise That Drives Transformation</h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              At MMK Solutions, we don't just provide technology—we partner with you to reinvent how your business operates. Our team of elite engineers and AI strategists focus on delivering impact, not just features.
            </p>

            <div className="space-y-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
