
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { ArticleCard, ContentBlock, ArticleAuthor } from '../types';

interface CaseStudyDetailPageProps {
  onBack: () => void;
  caseStudy: ArticleCard;
}

const CaseStudyDetailPage: React.FC<CaseStudyDetailPageProps> = ({ onBack, caseStudy }) => {
  const renderBlock = (block: ContentBlock) => {
    switch (block.type) {
      case 'heading':
        return <h2 className="text-3xl font-black uppercase tracking-tight text-black mt-16 mb-8">{block.content}</h2>;
      case 'text':
        return <div className="text-lg font-light leading-relaxed text-gray-700 mb-8">{block.content}</div>;
      case 'image':
        return (
          <figure className="my-16">
            <div className="rounded-sm overflow-hidden shadow-2xl">
              <img src={block.url} className="w-full h-auto" alt="" />
            </div>
            {block.caption && <figcaption className="text-center text-[10px] font-black uppercase text-gray-400 mt-4">{block.caption}</figcaption>}
          </figure>
        );
      case 'chart':
        return (
          <div className="my-16 p-10 bg-black text-white rounded-3xl">
            <h4 className="text-xs font-black uppercase text-[#86BC25] mb-10">{block.chartTitle}</h4>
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
      <section className="relative h-[65vh] w-full overflow-hidden bg-black">
        <img src={caseStudy.heroImageUrl || caseStudy.imageUrl} alt="" className="w-full h-full object-cover grayscale-[0.2] opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div className="absolute top-[100px] left-[6vw] lg:left-[8vw] z-20">
          <button onClick={onBack} className="flex items-center space-x-3 text-white font-black uppercase tracking-widest text-[10px] bg-black/40 backdrop-blur-xl px-6 py-3 rounded-full hover:bg-[#86BC25] hover:text-black transition-all border border-white/10">
            <ArrowLeft size={16} /><span>Success Stories</span>
          </button>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="max-w-5xl mb-24">
            <span className="bg-[#86BC25] text-black text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1 mb-10 inline-block">{caseStudy.category} Case Study</span>
            <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1] tracking-tighter mb-16 uppercase text-black">{caseStudy.title}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-gray-100 py-10">
              <div className="flex flex-col"><span className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Primary Impact</span><span className="text-2xl font-black text-[#86BC25] uppercase tracking-tighter">{caseStudy.impact || 'Global Transformation'}</span></div>
              <div className="flex flex-col"><span className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Timeline</span><span className="text-2xl font-black text-black uppercase tracking-tighter">{caseStudy.readTime || '14 Months'}</span></div>
              <div className="flex flex-col"><span className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Industry</span><span className="text-2xl font-black text-black uppercase tracking-tighter">{caseStudy.tag || 'Enterprise'}</span></div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-20">
            <div className="flex-1">
              {(caseStudy.contentBlocks || []).map(block => (
                <motion.div key={block.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  {renderBlock(block)}
                </motion.div>
              ))}
              {(!caseStudy.contentBlocks || caseStudy.contentBlocks.length === 0) && (
                <p className="text-xl font-light text-gray-600 leading-relaxed">{caseStudy.description}</p>
              )}
            </div>

            <aside className="lg:w-[400px] space-y-12">
              <div className="sticky top-40 space-y-12">
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Project Lead Team</h4>
                  <div className="space-y-4">
                    {(caseStudy.authors || []).map((author: ArticleAuthor) => (
                      <div key={author.id} className="flex items-center space-x-4 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                          {author.image && <img src={author.image} className="w-full h-full object-cover" />}
                        </div>
                        <div>
                          <span className="block font-black text-sm uppercase">{author.name}</span>
                          <span className="block text-[9px] text-gray-500 uppercase font-bold tracking-widest">{author.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-10 bg-black text-white rounded-3xl shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#86BC25]/10 blur-3xl" />
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#86BC25] mb-6">Engagement Overview</h4>
                  <p className="text-lg font-light leading-relaxed italic relative z-10">"True digital transformation is about optimizing how every part connects."</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter">Ready to transform?</h3>
          <button className="bg-black text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#86BC25] transition-all flex items-center space-x-4 mx-auto">
            <span>Connect with our experts</span><ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetailPage;
