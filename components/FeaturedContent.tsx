
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Headphones, FileText, Zap, Globe } from 'lucide-react';
import { ArticleCard } from '../types';
import StickyHeader from './StickyHeader';

interface FeaturedContentProps {
  items?: ArticleCard[];
  isLoading?: boolean;
  onNavigateToInsights?: () => void;
  onArticleClick?: (article: ArticleCard) => void;
}

const FeaturedContent: React.FC<FeaturedContentProps> = ({ items = [], isLoading = false, onNavigateToInsights, onArticleClick }) => {
  // Sort by date (latest first) and take top 8
  const featured = [...items]
    .sort((a, b) => {
      const dateA = new Date(a.created_at || 0).getTime();
      const dateB = new Date(b.created_at || 0).getTime();
      return dateB - dateA;
    })
    .slice(0, 8);

  const getIcon = (category: string) => {
    const cat = category?.toLowerCase() || '';
    if (cat.includes('podcast')) return <Headphones size={14} />;
    if (cat.includes('report')) return <Zap size={14} />;
    if (cat.includes('global')) return <Globe size={14} />;
    return <FileText size={14} />;
  };

  return (
    <section className="bg-gray-50 border-b border-gray-200 relative">
      <StickyHeader title="Our thinking" bgColor="bg-[#1076A8]" textColor="text-white" />
      <div className="py-[clamp(3rem,8vw,6rem)]">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter text-black uppercase">Latest Insights</h2>
              <div className="h-1.5 w-24 bg-[#1076A8]" />
            </div>
            <button 
              onClick={onNavigateToInsights}
              className="flex items-center space-x-2 text-black font-bold tracking-widest text-[10px] uppercase hover:text-[#1076A8] transition-colors group"
            >
              <span>View all perspectives</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              // Skeleton Loading State
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex flex-col h-[400px] animate-pulse">
                  <div className="mb-6 flex-1">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4" />
                    <div className="h-6 bg-gray-200 rounded w-1/2 mb-6" />
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-200 rounded w-2/3" />
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] bg-gray-200 rounded-md mt-auto" />
                </div>
              ))
            ) : (
              featured.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  onClick={() => onArticleClick ? onArticleClick(article) : onNavigateToInsights?.()}
                  className="group cursor-pointer bg-white rounded-lg p-6 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gray-200 flex flex-col h-full"
                >
                  {/* Text Content First (Top) */}
                  <div className="mb-6 flex-1">
                    <h3 className="text-xl font-bold mb-3 leading-tight tracking-tight text-black group-hover:text-[#1076A8] transition-colors line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="text-gray-500 text-xs font-light leading-relaxed line-clamp-3 mb-4">
                      {article.description || "Explore our latest strategic analysis and global perspectives on this evolving topic."}
                    </p>
                    <div className="flex items-center space-x-2 text-[10px] font-bold text-black uppercase tracking-wide">
                      <span>{article.category || 'Perspective'}</span>
                      <span className="text-gray-300">|</span>
                      <span className="text-gray-400 font-medium">{article.readTime || '5 min read'}</span>
                    </div>
                  </div>

                  {/* Image Bottom */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md mt-auto">
                    <img 
                      src={article.imageUrl} 
                      alt={article.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Optional Icon Overlay */}
                    <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur rounded-full p-1.5 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {getIcon(article.category)}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedContent;
