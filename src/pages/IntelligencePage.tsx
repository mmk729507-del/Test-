import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import IntelligenceDashboard from '../components/IntelligenceDashboard';
import Stats from '../components/Stats';
import ImageGallery from '../components/ImageGallery';
import Footer, { WhatsAppButton } from '../components/Footer';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

export default function IntelligencePage() {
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
            System <span className="text-secondary italic">Intelligence</span>
          </h1>
          <p className="text-slate-400 mt-6 max-w-2xl mx-auto px-6">
            Real-time monitoring and predictive analytics at the edge of possibility.
          </p>
        </div>
        <Stats />
        <IntelligenceDashboard />
        <ImageGallery />
      </main>
      <Footer />
      <WhatsAppButton />
    </motion.div>
  );
}
