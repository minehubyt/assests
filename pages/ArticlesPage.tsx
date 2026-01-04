
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { ArticleCard } from '../types';

interface ArticlesPageProps {
  items?: ArticleCard[];
}

const ArticlesPage: React.FC<ArticlesPageProps> = ({ items = [] }) => {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-black text-white pt-[clamp(120px,18vh,160px)] pb-20 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <nav className="flex items-center space-x-3 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-10">
              <button onClick={() => window.location.hash = ''} className="hover:text-white transition-colors">Home</button>
              <span>/</span>
              <button onClick={() => window.location.hash = 'insights'} className="hover:text-white transition-colors">Insights</button>
              <span>/</span>
              <span className="text-white">Articles</span>
            </nav>
            <h1 className="text-[clamp(2.5rem,10vw,8.5rem)] font-black leading-[0.85] tracking-tighter mb-12 uppercase">
              Latest <br /> <span className="text-gray-500">Perspectives</span>
            </h1>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#86BC25]/5 blur-[150px]" />
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {items.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer flex flex-col h-full border-b border-gray-100 pb-12 hover:border-[#86BC25] transition-all duration-500"
              >
                <div className="relative aspect-[16/10] overflow-hidden mb-10 rounded-sm">
                  <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute top-6 left-6"><span className="bg-black/80 backdrop-blur text-white px-3 py-1 text-[9px] font-black uppercase tracking-widest">{article.category}</span></div>
                </div>
                <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    <div className="flex items-center space-x-3"><Clock size={14} className="text-[#86BC25]" /><span>{article.readTime || '8 Min'} Read</span></div>
                  </div>
                  <h3 className="text-2xl font-black group-hover:text-[#86BC25] transition-colors uppercase leading-tight tracking-tight">{article.title}</h3>
                  <p className="text-gray-500 font-light line-clamp-3 leading-relaxed">{article.description}</p>
                  <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest group-hover:text-[#86BC25] transition-colors">
                    <span>Full Article</span>
                    <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArticlesPage;
