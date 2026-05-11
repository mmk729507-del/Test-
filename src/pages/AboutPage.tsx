import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import { Testimonials } from '../components/TrustElements';
import Footer, { WhatsAppButton } from '../components/Footer';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

export default function AboutPage() {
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
            Our <span className="text-secondary italic">Identity</span>
          </h1>
          <p className="text-slate-400 mt-6 max-w-2xl mx-auto px-6">
            Pioneering the intersection of human creativity and artificial intelligence to build the infrastructure of tomorrow.
          </p>
        </div>
        <About />
        <WhyChooseUs />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
    </motion.div>
  );
}
