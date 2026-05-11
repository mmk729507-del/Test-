import { motion } from 'motion/react';

const images = [
  {
    url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    title: "Cyber Security",
    category: "Shielding"
  },
  {
    url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    title: "Neural Hardware",
    category: "Infrastructure"
  },
  {
    url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    title: "Robotic Precision",
    category: "Automation"
  },
  {
    url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    title: "Global Data",
    category: "Intelligence"
  }
];

export default function ImageGallery() {
  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-10">
        <div className="text-center mb-16">
          <div className="label-mono mb-4 justify-center">
            <span /> Digital Ecosystem <span />
          </div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
            Where <span className="text-secondary italic">Innovation</span> Resides
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-80 rounded-[2rem] overflow-hidden border border-white/5"
            >
              <img 
                src={image.url} 
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6">
                <div className="text-[10px] font-mono text-secondary uppercase tracking-[0.2em] mb-1">
                  {image.category}
                </div>
                <div className="text-lg font-bold text-white tracking-tight">
                  {image.title}
                </div>
              </div>
              
              {/* Animated Corner */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 border-t border-r border-secondary rounded-tr-lg" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
