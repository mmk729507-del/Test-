import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import NewsSection from '../components/NewsSection';
import SaaSBanner from '../components/SaaSBanner';
import PhilosophyTeaser from '../components/PhilosophyTeaser';
import FeatureShowcase from '../components/FeatureShowcase';
import Process from '../components/Process';
import { CaseStudies } from '../components/TrustElements';
import ContactBanner from '../components/ContactBanner';
import Footer, { WhatsAppButton } from '../components/Footer';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export default function HomePage() {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
    >
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <NewsSection />
        <SaaSBanner />
        <Services />
        <PhilosophyTeaser />
        <FeatureShowcase />
        <Process />
        <CaseStudies />
        <ContactBanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </motion.div>
  );
}
