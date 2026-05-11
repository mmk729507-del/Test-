import { motion } from 'motion/react';

const partners = [
  "AETHER", "CYBERDYNE", "LUMINA", "NEXUS", "OCTANE", "QUANTUM", "VERIDIAN"
];

export default function PartnerCloud() {
  return (
    <section className="py-20 bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center mb-12">
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-[0.5em]">
            Trusted by industry leaders worldwide
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-30">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              className="text-xl md:text-2xl font-black text-white px-4 cursor-default transition-all"
              style={{ letterSpacing: '0.2em' }}
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
