import { motion } from 'motion/react';
import { Linkedin, Twitter, Github, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4 lg:col-span-5">
            <Link to="/" className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity">
              <div className="bg-transparent inline-block">
                <img 
                  src="https://i.postimg.cc/nrBDvcFJ/Untitled-design-(95).png" 
                  alt="MMK Solutions Logo" 
                  className="h-20 w-auto object-contain mix-blend-screen brightness-125"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
              We design and build intelligent systems that automate, scale, and optimize your operations for the digital age.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-secondary hover:border-secondary transition-all bg-white/5">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-secondary hover:border-secondary transition-all bg-white/5">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-secondary hover:border-secondary transition-all bg-white/5">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><Link to="/about" className="hover:text-secondary transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors">Services</Link></li>
              <li><Link to="/intelligence" className="hover:text-secondary transition-colors">Intelligence</Link></li>
              <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-secondary transition-colors text-white/20">Admin</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">Solutions</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><Link to="/services" className="hover:text-secondary transition-colors">AI Architecture</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors">Automation</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors">Data Systems</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors">Integrations</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
             <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                <h4 className="font-bold text-white mb-4 text-sm">Stay Innovative</h4>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">Join our monthly newsletter for AI insights and strategy.</p>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="email@company.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-secondary" 
                  />
                  <button className="absolute right-2 top-2 bottom-2 w-9 bg-secondary text-primary rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                    <ArrowRight size={16} />
                  </button>
                </div>
             </div>
          </div>
        </div>

        <div className="py-10 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] whitespace-nowrap">Trusted By Industry Leaders:</span>
               <div className="flex flex-wrap justify-center items-center gap-6 opacity-30 grayscale saturate-0 text-sm font-bold tracking-widest text-slate-400">
                  <span>NEXUS</span>
                  <span>QUANTUM</span>
                  <span>ORBITA</span>
                  <span>CORE SYST</span>
               </div>
            </div>
            <div className="flex items-center gap-8 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
               <span>© {currentYear} MMK SOLUTIONS</span>
               <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/+201060623653"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <div className="absolute right-full mr-4 bg-white text-gray-800 px-4 py-2 rounded-xl shadow-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us
      </div>
      <svg 
        viewBox="0 0 24 24" 
        className="w-6 h-6 fill-current"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.24-.581-.48-.501-.669-.511-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </motion.a>
  );
}
