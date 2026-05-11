import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const cases = [
  {
    company: "Global Logistics Corp",
    title: "AI Demand Forecasting",
    problem: "Inefficient inventory management causing 20% waste.",
    solution: "Custom neural network model predicting stock needs with 94% accuracy.",
    result: "30% reduction in storage costs within 6 months.",
    img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1200"
  },
  {
    company: "FinTech Innovations",
    title: "Automated Fraud Detection",
    problem: "Legacy systems missing 15% of suspicious transactions.",
    solution: "Real-time anomaly detection system built on behavioral analysis.",
    result: "Fraud detection rate increased to 99.2% with zero downtime.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
  }
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, NexaFlow",
    text: "MMK Solutions didn't just give us a tool; they redefined our entire workflow. Their automation engine saved us thousands of hours in the first quarter alone.",
    rating: 5
  },
  {
    name: "Michael Rodriquez",
    role: "Operations Director, BluePoint",
    text: "The customized ERP integration was seamless. They understood our business logic better than we did. Highly recommended for complex digital transformation.",
    rating: 5
  }
];

export function CaseStudies() {
  return (
    <section className="py-24 bg-dark" id="case-studies">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-white mb-4">Proven Results, <br /><span className="text-secondary">Not Just Promises</span></h2>
            <p className="text-white/60">Explore how we've helped industry leaders overcome their most complex technical hurdles.</p>
          </div>
          <a href="#contact" className="text-white font-bold border-b-2 border-secondary pb-1 hover:text-secondary transition-colors">View All Case Studies</a>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {cases.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video rounded-3xl overflow-hidden mb-8 shadow-xl">
                 <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="inline-block px-3 py-1 bg-secondary/10 rounded-full text-secondary text-[10px] font-bold uppercase tracking-widest mb-4">
                {item.company}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <div className="space-y-4 text-sm">
                <p><span className="font-bold text-white">Problem:</span> <span className="text-white/60">{item.problem}</span></p>
                <p><span className="font-bold text-white">Solution:</span> <span className="text-white/60">{item.solution}</span></p>
                <p><span className="font-bold text-white">Result:</span> <span className="text-secondary font-bold">{item.result}</span></p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Client Success Stories</h2>
          <p className="text-gray-500">Don't take our word for it—hear from the leaders we've empowered.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 relative overflow-hidden"
            >
              <Quote className="absolute -top-4 -right-4 w-24 h-24 text-gray-50 opacity-50" />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, star) => (
                  <Star key={star} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-lg text-gray-700 leading-relaxed italic mb-8 relative z-10">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-tr from-primary to-secondary" />
                <div>
                  <div className="font-bold text-primary">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
