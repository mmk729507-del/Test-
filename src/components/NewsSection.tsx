import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Newspaper, Calendar, Tag, ChevronRight } from 'lucide-react';
import { db, isConfigured } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, Timestamp } from 'firebase/firestore';

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  imageUrl: string;
  publishedAt: Timestamp;
}

export default function NewsSection() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isConfigured) {
      // Demo articles
      setArticles([
        {
          id: '1',
          title: 'MMK Egypt: Pioneering Enterprise AI in North Africa',
          content: 'Establishing a new Center of Excellence in Cairo to drive digital transformation across the region.',
          category: 'Company News',
          imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
          publishedAt: Timestamp.now()
        },
        {
          id: '2',
          title: '2026 Tech Trends: Beyond Generative AI',
          content: 'A deep dive into agentic workflows and autonomous reasoning systems shaping the next decade.',
          category: 'AI Insights',
          imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
          publishedAt: Timestamp.now()
        },
        {
          id: '3',
          title: 'Optimizing Supply Chains with Deep Learning',
          content: 'How our latest deployment saved a logistics partner 24% in operational costs.',
          category: 'Case Study',
          imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
          publishedAt: Timestamp.now()
        }
      ]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'news'), orderBy('publishedAt', 'desc'), limit(3));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as NewsArticle[];
      setArticles(newsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="py-32 relative overflow-hidden bg-[#080B14]">
      {/* Decorative background elements */}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 technical-grid opacity-[0.03]" />
      
      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="label-mono mb-6"
            >
              <span className="w-12 h-[1px] bg-secondary" />
              INTELLIGENCE_FEED_V7.2
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-black text-white leading-[0.9] tracking-tighter"
            >
              Latest from <span className="text-secondary italic">The Lab</span>
            </motion.h2>
          </div>
          <motion.a 
            href="/intelligence"
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 py-3 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all group group/btn"
          >
            <span className="text-xs uppercase tracking-widest">Access Full Archives</span>
            <ChevronRight size={16} className="text-secondary group-hover/btn:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {articles.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-8 border border-white/10 bg-white/5">
                  <img 
                    src={article.imageUrl || "https://images.unsplash.com/photo-1620712943543-bcc4628c9757?q=80&w=800&auto=format&fit=crop"} 
                    alt={article.title}
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#080B14] via-[#080B14]/20 to-transparent" />
                  
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center gap-2 text-white/40 text-[10px] font-mono mb-3 uppercase tracking-[0.2em]">
                      <div className="w-1 h-1 rounded-full bg-secondary animate-pulse" />
                      {article.category}
                    </div>
                    <h3 className="text-2xl font-black text-white leading-tight mb-2 group-hover:text-secondary transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>

                <div className="px-4">
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
                    {article.content}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-white/20 uppercase tracking-widest">
                      <Calendar size={12} />
                      {article.publishedAt.toDate().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-secondary group-hover:text-white group-hover:border-secondary transition-all">
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-40 border border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center text-center">
            <Newspaper size={48} className="text-white/5 mb-6" />
            <div className="text-[10px] font-mono text-secondary uppercase tracking-[0.3em] mb-2">Systems Online</div>
            <div className="text-white/20 font-bold italic">No intelligence reports currently published to local nodes.</div>
            {isConfigured && (
              <a href="/admin" className="mt-8 text-xs font-bold text-white/40 hover:text-white underline underline-offset-4">
                Initialize Content via Core Dashboard
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
