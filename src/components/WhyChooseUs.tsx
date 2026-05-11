import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Shield, Target, Rocket, Users } from 'lucide-react';

const stats = [
  { label: 'Projects Delivered', value: 120, suffix: '+' },
  { label: 'Clients Served', value: 50, suffix: '+' },
  { label: 'Efficiency Gained', value: 45, suffix: '%' },
  { label: 'Uptime Guarantee', value: 99.9, suffix: '%' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsInView(true);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyChooseUs() {
  const containerRef = useRef(null);
  
  return (
    <section className="py-24 bg-dark text-white overflow-hidden relative" id="why-us">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-secondary rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block text-secondary font-bold text-xs uppercase tracking-widest mb-4 border border-secondary/30 px-4 py-1 rounded-full"
            >
              The MMK Edge
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Why Forward-Thinking <br /><span className="text-secondary">Leaders Choose Us</span></h2>
            
            <div className="mb-12 relative group overflow-hidden rounded-3xl border border-white/10 aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
                alt="Precision engineering"
                className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest">Quality Assurance Phase</span>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                  <Target className="text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Tailored AI Solutions</h4>
                  <p className="text-white/60 text-sm leading-relaxed">No generic templates. We build bespoke systems that align perfectly with your specific business goals and operational constraints.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                  <Rocket className="text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Fast Implementation</h4>
                  <p className="text-white/60 text-sm leading-relaxed">Our agile development cycles ensure you see results and ROI in weeks, not months. We believe in rapid prototyping and iterative excellence.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                  <Shield className="text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Scalable Architecture</h4>
                  <p className="text-white/60 text-sm leading-relaxed">Built for today, ready for tomorrow. Our systems are designed to handle exponential growth without sacrificing performance or cost-efficiency.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl text-center flex flex-col justify-center aspect-square"
              >
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-medium text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
