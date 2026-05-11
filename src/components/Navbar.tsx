import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Intelligence', href: '/intelligence' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-dark/95 backdrop-blur-lg border-b border-white/5 py-4 shadow-xl' : 'bg-transparent py-6'
      }`}
      id="navbar"
    >
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="h-16 md:h-20 w-auto flex items-center justify-center bg-transparent">
            <img 
              src="https://i.postimg.cc/nrBDvcFJ/Untitled-design-(95).png" 
              alt="MMK Solutions Logo" 
              className="h-full w-auto object-contain mix-blend-screen brightness-125"
              referrerPolicy="no-referrer"
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className={`text-sm font-semibold transition-all hover:scale-105 ${
                location.pathname === link.href 
                ? 'text-secondary' 
                : scrolled ? 'text-white/70 hover:text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <motion.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/contact"
              className="bg-primary text-white border border-secondary/20 px-7 py-3 rounded-full text-sm font-bold shadow-lg shadow-primary/20 transition-all block"
            >
              Book Consultation
            </Link>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden absolute top-full left-0 right-0 bg-dark border-t border-white/5 shadow-xl overflow-hidden"
        >
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className={`text-xl font-bold transition-colors ${
                  location.pathname === link.href ? 'text-secondary' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact"
              className="bg-secondary text-primary px-6 py-4 rounded-2xl text-center font-black uppercase text-sm tracking-widest shadow-lg"
            >
              Book Free Consultation
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
