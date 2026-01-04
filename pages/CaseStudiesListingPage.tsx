
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe } from 'lucide-react';

const CATEGORIES = ['All', 'Audit & Assurance', 'Consulting', 'Tax', 'Financial Advisory', 'Risk Advisory'];

interface CaseStudiesListingPageProps {
  items?: any[];
  onCaseClick: (id: string) => void;
}

const CaseStudiesListingPage: React.FC<CaseStudiesListingPageProps> = ({ items = [], onCaseClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = items.filter(item => 
    activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-black text-white pt-[clamp(120px,18vh,160px)] pb-24 overflow-hidden relative">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <nav className="flex items-center space-x-3 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-10">
              <button onClick={() => window.location.hash = ''} className="hover:text-white transition-colors">Home</button>
              <span>/</span>
              <button onClick={() => window.location.hash = 'insights'} className="hover:text-white transition-colors">Insights</button>
              <span>/</span>
              <span className="text-white">Case Studies</span>
            </nav>
            <h1 className="text-[clamp(2.5rem,10vw,8.5rem)] font-black leading-[0.85] tracking-tighter mb-10 uppercase">
              Success <br /> <span className="text-gray-400">Stories</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="sticky top-[70px] bg-white border-b border-gray-100 z-[140]">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] flex items-center py-6 overflow-x-auto no-scrollbar space-x-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap text-[10px] font-black uppercase tracking-widest transition-all relative py-1 ${
                activeCategory === cat ? 'text-[#86BC25]' : 'text-gray-400 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onCaseClick(item.id)}
                className="group cursor-pointer bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute top-6 left-6"><span className="bg-black/80 backdrop-blur text-white px-3 py-1 text-[9px] font-black uppercase tracking-widest">{item.category}</span></div>
                </div>
                <div className="p-12 space-y-6">
                  <h3 className="text-3xl font-black uppercase tracking-tight group-hover:text-[#86BC25] transition-colors leading-none">{item.title}</h3>
                  <p className="text-gray-500 font-light leading-relaxed line-clamp-3">{item.description}</p>
                  <div className="pt-6 flex items-center justify-between border-t border-gray-50">
                    <span className="text-[10px] font-black uppercase tracking-widest">Read Full Story</span>
                    <ArrowRight size={20} className="text-gray-300 group-hover:text-black group-hover:translate-x-2 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesListingPage;
