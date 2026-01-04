
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, PlayCircle, ExternalLink, ChevronRight, Loader2 } from 'lucide-react';
import { ArticleCard } from '../types';

interface InsightsPageProps {
  items?: ArticleCard[];
  onArticleClick?: (article: ArticleCard) => void;
}

const InsightsPage: React.FC<InsightsPageProps> = ({ items = [], onArticleClick }) => {
  // STRICT CLOUD MODE: If no items, show loading or empty state. No static fallback.
  if (items.length === 0) {
    return (
      <div className="bg-white min-h-screen pt-[150px] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-[#1076A8] mb-4" size={40} />
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Syncing Global Insights...</p>
      </div>
    );
  }

  // Use actual first item from DB as lead
  const leadArticle = items[0];

  return (
    <div className="bg-white min-h-screen pt-[100px] font-sans text-black">
      {/* 1. HEADER AREA */}
      <section className="border-b border-gray-200 py-12">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1400px]">
          <h1 className="text-5xl font-black tracking-tight mb-2">Vedartha Insights</h1>
          <p className="text-xl text-gray-500 font-light italic">Helping future-focused leaders navigate what's next</p>
        </div>
      </section>

      {/* 2. MAIN FEATURED SECTION */}
      <section className="py-12 border-b border-gray-200">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Featured Text */}
            <div className="lg:w-1/4 space-y-4">
              <h2 className="text-2xl font-black leading-tight hover:underline cursor-pointer" onClick={() => onArticleClick?.(leadArticle)}>
                {leadArticle.title}
              </h2>
              <p className="text-lg font-serif italic leading-relaxed text-gray-800 line-clamp-4">
                {leadArticle.description}
              </p>
              <div className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                {leadArticle.category?.toUpperCase() || 'PERSPECTIVE'} • {leadArticle.readTime?.toUpperCase() || 'READ NOW'}
              </div>
            </div>

            {/* Center: Hero Image */}
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => onArticleClick?.(leadArticle)}>
                <img 
                  src={leadArticle.imageUrl} 
                  alt={leadArticle.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="lg:w-1/4 space-y-10">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest border-b border-gray-200 pb-2 mb-6">Featured</h4>
                <div className="space-y-8">
                  {items.slice(1, 3).map((item) => (
                    <div key={item.id} className="group cursor-pointer" onClick={() => onArticleClick?.(item)}>
                      <h5 className="font-black text-sm mb-2 group-hover:underline line-clamp-2">{item.title}</h5>
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest border-b border-gray-200 pb-2 mb-6">Trending</h4>
                <div className="space-y-6">
                  {items.slice(3, 5).map((item) => (
                    <div key={item.id} className="group cursor-pointer" onClick={() => onArticleClick?.(item)}>
                      <h5 className="font-black text-sm mb-1 group-hover:underline line-clamp-2">{item.title}</h5>
                      <div className="text-[9px] font-bold text-gray-400 uppercase">{item.category} • {item.readTime || '5 min'}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPOTLIGHT SECTION - Using remaining DB items */}
      {items.length > 5 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1400px]">
            <h2 className="text-4xl font-black tracking-tight mb-12">Spotlight</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {items.slice(5, 8).map((item) => (
                <div key={item.id} className="group cursor-pointer" onClick={() => onArticleClick?.(item)}>
                  <div className="aspect-[4/3] bg-gray-100 mb-8 overflow-hidden">
                    <img src={item.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 group-hover:underline line-clamp-2">{item.title}</h3>
                  <p className="text-gray-600 font-light leading-relaxed line-clamp-3">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. VIDEOS STRIP (Static for now as requested layout, but could be dynamic) */}
      <section className="py-20 bg-[#f7f7f7]">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1400px]">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/4">
              <h2 className="text-4xl font-black mb-4">Videos</h2>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8">From Vedartha Insights</p>
              <p className="text-gray-600 font-light leading-relaxed mb-8">
                Stay informed with content built for today's business leaders. From data visualizations to expert commentary, our video content delivers concise information.
              </p>
              <a href="#" className="text-[#1076A8] font-black text-sm hover:underline flex items-center gap-2">
                Subscribe to Vedartha Insights on YouTube <ExternalLink size={14} />
              </a>
            </div>
            
            <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-8 border-l border-gray-200 pl-0 md:pl-12 lg:pl-16">
              <div className="flex gap-6 group cursor-pointer">
                <div className="w-40 h-40 shrink-0 bg-gray-200 relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <PlayCircle className="text-white" size={40} />
                  </div>
                </div>
                <h4 className="font-black text-lg leading-tight group-hover:underline">1985 vs. now: How holiday shopping has changed over 40 years</h4>
              </div>
              <div className="flex gap-6 group cursor-pointer">
                <div className="w-40 h-40 shrink-0 bg-gray-200 relative overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <PlayCircle className="text-white" size={40} />
                  </div>
                </div>
                <h4 className="font-black text-lg leading-tight group-hover:underline">The CEO's new challenge: Designing systems—not just strategy and culture</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MAGAZINE BANNER */}
      <section className="bg-[#E6F7FA] py-16">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1400px]">
          <div className="flex flex-col md:flex-row items-center gap-12 border-t border-gray-200 pt-12">
            <div className="w-full md:w-1/3">
              <img src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=600" className="w-full h-auto shadow-xl" alt="Magazine" />
            </div>
            <div className="w-full md:w-2/3">
               <h2 className="text-5xl font-black tracking-tighter mb-4">Vedartha Insights Magazine</h2>
               <p className="text-2xl font-light text-gray-600 mb-8">Advancing the AI conversation</p>
               <button className="text-[10px] font-black uppercase tracking-[0.3em] border-b-2 border-black pb-1 hover:text-[#1076A8] hover:border-[#1076A8] transition-all">Read the latest issue</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NEWSLETTER STRIP (STYLIZED) */}
      <section className="bg-black py-20 text-white border-t border-white/10">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1400px]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">Stay at the <br /> <span className="text-[#1076A8]">Frontier.</span></h3>
            <div className="flex gap-4 w-full md:w-auto">
              <input type="email" placeholder="Email address" className="bg-white/10 border border-white/20 px-6 py-4 rounded-sm flex-1 md:w-80 text-white outline-none focus:border-[#1076A8]" />
              <button className="bg-[#1076A8] text-white px-10 py-4 rounded-sm font-black uppercase text-[10px] tracking-widest hover:brightness-110">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightsPage;
