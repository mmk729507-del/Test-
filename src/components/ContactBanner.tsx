import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Terminal, Send } from 'lucide-react';

export default function ContactBanner() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-dark rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-secondary text-[10px] uppercase font-mono tracking-widest mb-6">
              <Terminal size={12} />
              <span>System_Ready</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-none mb-6">
              LET'S START THE <br />
              <span className="text-secondary italic">CONVERSATION.</span>
            </h2>
            <p className="text-white/40 text-lg max-w-md">
              Our strategist is ready to map out your digital roadmap. No obligation, just intelligence.
            </p>
          </div>

          <div className="relative z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="bg-secondary text-primary px-12 py-6 rounded-2xl font-black text-lg shadow-2xl shadow-secondary/20 flex items-center gap-4 group"
              >
                CONTACT US
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
