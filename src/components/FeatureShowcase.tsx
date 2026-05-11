import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Layers, 
  Users, 
  ShoppingCart, 
  Smartphone, 
  Monitor,
  ArrowUpRight
} from 'lucide-react';

const features = [
  { icon: Layers, title: "ERP Ecosystems", desc: "Global asset management." },
  { icon: Users, title: "CRM Intelligence", desc: "Customer journey mapping." },
  { icon: ShoppingCart, title: "E-Commerce", desc: "Next-gen retail logic." },
  { icon: Smartphone, title: "Mobile Core", desc: "High-performance apps." }
];

export default function FeatureShowcase() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white"
          >
            CORE <span className="text-secondary italic">CATALYSTS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-1 text-white bg-white/5 border border-white/10 rounded-[2rem] hover:bg-secondary/10 hover:border-secondary transition-all"
            >
              <div className="p-8 h-full flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-primary transition-colors">
                  <item.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-white/40 text-sm mb-6">{item.desc}</p>
                <div className="mt-auto pt-4 flex justify-center">
                   <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-dark transition-all">
                     <ArrowUpRight size={18} />
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/services" className="text-secondary font-mono text-sm tracking-widest hover:underline uppercase">
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
