import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import Footer, { WhatsAppButton } from '../components/Footer';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

export default function ContactPage() {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
      className="pt-20 bg-dark"
    >
      <Navbar />
      <main>
        <div className="py-20 text-center bg-dark border-b border-white/5">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
            Get In <span className="text-secondary italic">Touch</span>
          </h1>
          <p className="text-slate-400 mt-6 max-w-2xl mx-auto px-6">
            Let's discuss how we can build your technical future together.
          </p>
        </div>
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </motion.div>
  );
}
