import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Settings, 
  Database, 
  MessageSquare, 
  BarChart3, 
  ChevronRight, 
  Workflow, 
  ShieldCheck, 
  Cloud,
  GraduationCap,
  Plane,
  ShoppingCart,
  Store,
  Smartphone,
  Monitor,
  Users,
  Layers,
  Ticket,
  Briefcase
} from 'lucide-react';

const services = [
  {
    icon: Layers,
    title: "ERP Solutions",
    description: "Fully integrated Enterprise Resource Planning systems covering HR, Finance, Supply Chain, and Inventory.",
    tags: ["Integrated", "Finance", "HR"],
    color: "#2EA6D6"
  },
  {
    icon: Users,
    title: "CRM Systems",
    description: "Strategic customer relationship management tools to optimize sales pipelines and customer engagement.",
    tags: ["Sales", "Loyalty", "Support"],
    color: "#4FD1E8"
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce",
    description: "High-performance digital storefronts with integrated inventory and seamless payment processing.",
    tags: ["Retail", "Payments", "Inventory"],
    color: "#7FE3F2"
  },
  {
    icon: Smartphone,
    title: "Mobile APPS",
    description: "Custom native and cross-platform mobile applications built for high performance and engagement.",
    tags: ["iOS", "Android", "React Native"],
    color: "#A6F0FF"
  },
  {
    icon: GraduationCap,
    title: "LMS & EDU APP",
    description: "Comprehensive digital learning platforms and educational portals for institutions and training.",
    tags: ["Education", "E-Learning", "Portals"],
    color: "#2EA6D6"
  },
  {
    icon: Plane,
    title: "Tourism Technology",
    description: "Specialized tech solutions for travel agencies, hotels, and destination management systems.",
    tags: ["Hotels", "Travel", "Bookings"],
    color: "#4FD1E8"
  },
  {
    icon: Ticket,
    title: "Ticketing App",
    description: "Efficient support and service desk management systems for streamlined operations and tracking.",
    tags: ["Support", "Helpdesk", "SLA"],
    color: "#7FE3F2"
  },
  {
    icon: Monitor,
    title: "Web Development",
    description: "Complete digital presence including custom landing pages and complex enterprise web platforms.",
    tags: ["React", "Landing", "Fullstack"],
    color: "#A6F0FF"
  },
  {
    icon: Store,
    title: "Retail Management",
    description: "Seamless point-of-sale and backend management for modern retail operations and analytics.",
    tags: ["POS", "Backend", "Analytics"],
    color: "#2EA6D6"
  },
  {
    icon: Briefcase,
    title: "Career Solutions",
    description: "Building future-focused teams with specialized talent acquisition and management platforms.",
    tags: ["HR Tech", "Recruitment", "Talent"],
    color: "#4FD1E8"
  },
  {
    icon: Brain,
    title: "Custom AI Development",
    description: "Bespoke artificial intelligence solutions, from LLM integration to predictive analytics models.",
    tags: ["ML", "LLMs", "Automation"],
    color: "#7FE3F2"
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="services">
      {/* Visual Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="label-mono mb-4"
            >
              <span /> Capabilities <span />
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white"
            >
              Software <span className="text-secondary italic">Solutions</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-sm mb-2"
          >
            We don't just provide services; we build the technical backbone that allows your enterprise to scale without friction.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="h-full p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/5 hover:border-secondary/50 transition-all duration-500 relative overflow-hidden flex flex-col">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 relative z-10 shadow-lg group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${service.color}15`, color: service.color }}
                >
                  <service.icon size={28} />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 relative z-10 flex-grow">
                  {service.description}
                </p>
                
                <div className="flex flex-wrap gap-2 relative z-10 mb-8">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-mono text-white/40 uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all relative z-10"
                >
                  Learn More
                  <ChevronRight size={14} />
                </Link>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-10 transition-opacity">
                  <div className="w-12 h-12 border-t-2 border-r-2 border-secondary rounded-tr-xl" />
                </div>
              </div>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group relative"
          >
            <div className="h-full p-8 rounded-[2.5rem] bg-primary text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-20 rounded-full blur-3xl translate-x-10 -translate-y-10" />
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-6 leading-tight">Ready to <br />Transform?</h3>
                <p className="text-white/60 text-sm mb-12 leading-relaxed">
                  Every project starts with a conversation. Let's discuss your roadmap for the AI-first era.
                </p>
              </div>
              <Link 
                to="/contact"
                className="w-full bg-secondary text-primary py-5 rounded-[1.5rem] font-black text-sm text-center block shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-transform relative z-10"
              >
                Start Your Project
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
