
import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Share2, Bookmark, Clock, ArrowLeft, Linkedin, Mail, ExternalLink, FileDown } from 'lucide-react';
import { ArticleCard, ContentBlock, ArticleAuthor } from '../types';

interface InsightPostPageProps {
  onBack: () => void;
  onAuthorClick: (authorData: any) => void;
  article: ArticleCard;
}

const InsightPostPage: React.FC<InsightPostPageProps> = ({ onBack, onAuthorClick, article }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const handleDownload = () => {
    if (article.pdfUrl) {
      // Direct browser-level download trigger
      const link = document.createElement('a');
      link.href = article.pdfUrl;
      link.target = '_blank';
      // Force direct download behavior for supported browsers
      link.setAttribute('download', `${article.title.replace(/\s/g, '_')}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const renderBlock = (block: ContentBlock) => {
    const commonStyles = {
      color: block.textColor || 'inherit',
      backgroundColor: block.highlightColor || 'transparent',
      textAlign: block.alignment || 'left',
      marginBottom: `${block.spacingAfter || 24}px`
    };

    switch (block.type) {
      case 'heading':
        return (
          <h2 
            className={`font-black uppercase tracking-tight text-black mt-12 mb-8 ${
              block.fontSize === '5xl' ? 'text-7xl' : 
              block.fontSize === '4xl' ? 'text-6xl' : 
              block.fontSize === '3xl' ? 'text-5xl' : 
              block.fontSize === '2xl' ? 'text-4xl' : 'text-3xl'
            }`}
            style={commonStyles}
          >
            {block.content}
          </h2>
        );
      case 'text':
        return (
          <div 
            className={`font-light leading-relaxed mb-8 text-gray-700 ${
              block.fontSize === 'xl' ? 'text-2xl' : 
              block.fontSize === 'lg' ? 'text-xl' : 
              block.fontSize === 'sm' ? 'text-sm' : 'text-lg'
            }`}
            style={commonStyles}
          >
            {block.content}
          </div>
        );
      case 'spacer':
        return <div style={{ height: `${block.spacingAfter || 40}px` }} />;
      case 'image':
        return (
          <figure className="my-16 space-y-4" style={{ marginBottom: `${block.spacingAfter || 64}px` }}>
            <div className="rounded-sm overflow-hidden shadow-2xl">
              <img src={block.url} className="w-full h-auto object-cover" alt={block.caption || ''} />
            </div>
            {block.caption && <figcaption className="text-center text-[10px] font-black uppercase tracking-widest text-gray-400">{block.caption}</figcaption>}
          </figure>
        );
      case 'chart':
        return (
          <div className="my-16 p-10 bg-black text-white rounded-3xl relative overflow-hidden" style={{ marginBottom: `${block.spacingAfter || 64}px` }}>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-[#86BC25] mb-10">{block.chartTitle}</h4>
            <div className="space-y-6">
              {block.chartData?.map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.value}%` }} transition={{ duration: 1 }} className="h-full bg-[#86BC25]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-[#86BC25] z-[300] origin-left" style={{ scaleX }} />

      <section className="relative h-[60vh] md:h-[75vh] w-full overflow-hidden bg-black">
        <img src={article.heroImageUrl || article.imageUrl} alt="" className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-[120px] left-[6vw] lg:left-[8vw] z-20">
          <button onClick={onBack} className="flex items-center space-x-2 text-white font-black uppercase tracking-widest text-[10px] bg-black/50 backdrop-blur-md px-4 py-2 rounded-full hover:bg-[#86BC25] hover:text-black transition-all">
            <ArrowLeft size={14} /><span>Return to Feed</span>
          </button>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="max-w-4xl mb-20">
            <nav className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8">
              <button onClick={() => window.location.hash = ''} className="hover:text-black transition-colors">Home</button>
              <span className="text-gray-300">/</span>
              <button onClick={onBack} className="hover:text-black transition-colors">Our Thinking</button>
              <span className="text-gray-300">/</span>
              <span className="text-gray-400">{article.category}</span>
            </nav>
            <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1.05] tracking-tighter mb-10 uppercase text-black">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-8 border-y border-gray-100 py-6">
              <div className="flex items-center space-x-3"><Clock size={16} className="text-gray-300" /><span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{article.readTime || 'Strategic Analysis'}</span></div>
              <div className="h-4 w-[1px] bg-gray-200" /><div className="text-[10px] font-black uppercase tracking-widest text-gray-400 uppercase">Sync: {new Date(article.created_at || Date.now()).toLocaleDateString()}</div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
            <div className="flex-1 lg:max-w-4xl">
              <div className="report-content">
                {/* Description serves as the Lead Paragraph/Deck */}
                {article.description && (
                  <p className="text-2xl font-light text-gray-600 leading-relaxed mb-12 border-l-4 border-[#86BC25] pl-6 italic">
                    {article.description}
                  </p>
                )}

                {(article.contentBlocks || []).map((block) => (
                  <motion.div key={block.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    {renderBlock(block)}
                  </motion.div>
                ))}
              </div>

              <div className="mt-20 pt-10 border-t border-gray-100 flex flex-wrap items-center justify-between gap-8">
                <div className="flex items-center space-x-6">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Share Insight:</span>
                  <div className="flex items-center space-x-4">
                    <button className="text-gray-400 hover:text-[#86BC25] transition-colors"><Linkedin size={20} /></button>
                    <button className="text-gray-400 hover:text-[#86BC25] transition-colors"><Share2 size={20} /></button>
                    <button className="text-gray-400 hover:text-[#86BC25] transition-colors"><Mail size={20} /></button>
                  </div>
                </div>
                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest hover:text-[#86BC25] transition-colors">
                  <Bookmark size={18} /><span>Bookmark Perspective</span>
                </button>
              </div>
            </div>

            <aside className="lg:w-[350px] space-y-12">
              {article.pdfUrl && (
                <div className="p-8 bg-black text-white rounded-3xl shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 blur-3xl group-hover:bg-[#86BC25]/20 transition-all" />
                  <div className="relative z-10">
                    <FileDown size={32} className="text-gray-400 mb-6" />
                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-tight">Strategic Vault <br /> Archive</h4>
                    <p className="text-xs text-gray-400 font-light mb-8 leading-relaxed uppercase">Download the complete briefing including high-resolution datasets and tactical projections.</p>
                    <button 
                      onClick={handleDownload}
                      className="w-full bg-white text-black py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#86BC25] active:scale-95 transition-all shadow-xl"
                    >
                      Download Full PDF
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-8">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Lead Contributors</h4>
                <div className="space-y-6">
                  {(article.authors || []).map((author: ArticleAuthor) => (
                    <div key={author.id} onClick={() => onAuthorClick(author)} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 group cursor-pointer hover:border-black transition-all">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-lg flex-shrink-0 bg-gray-200">
                          {author.image && <img src={author.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={author.name} />}
                        </div>
                        <div className="overflow-hidden">
                          <span className="block font-black text-sm leading-tight uppercase group-hover:text-black transition-colors truncate">{author.name}</span>
                          <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1 truncate">{author.role}</span>
                        </div>
                      </div>
                      <button className="flex items-center space-x-2 text-[9px] font-black uppercase tracking-[0.2em] text-black border-b border-black pb-1 hover:text-[#86BC25] hover:border-[#86BC25] transition-all">
                        <span>Lead Profile</span><ExternalLink size={10} />
                      </button>
                    </div>
                  ))}
                  {(!article.authors || article.authors.length === 0) && (
                    <div className="text-gray-400 text-[10px] font-bold uppercase tracking-widest py-10 text-center border-2 border-dashed border-gray-100 rounded-2xl">Vedartha Global Desk</div>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightPostPage;
