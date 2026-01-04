
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Pause } from 'lucide-react';

interface PodcastsPageProps {
  items?: any[];
  onPodcastClick?: (podcast: any) => void;
}

const PodcastsPage: React.FC<PodcastsPageProps> = ({ items = [], onPodcastClick }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const togglePlay = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setPlayingId(playingId === id ? null : id);
  };
  const activeEpisode = items.find(e => e.id === playingId);

  return (
    <div className="bg-white min-h-screen pt-[100px]">
      <section className="bg-black text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <nav className="flex items-center space-x-3 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-10">
              <button onClick={() => window.location.hash = ''} className="hover:text-white transition-colors">Home</button>
              <span>/</span>
              <button onClick={() => window.location.hash = 'insights'} className="hover:text-white transition-colors">Insights</button>
              <span>/</span>
              <span className="text-white">Podcasts</span>
            </nav>
            <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-black leading-[0.85] tracking-tighter mb-12 uppercase">
              Strategic <br /> <span className="text-gray-500">Audio</span>
            </h1>
          </motion.div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full h-40 opacity-15 flex items-end justify-center space-x-1.5 px-4 pointer-events-none">
          {Array.from({ length: 80 }).map((_, i) => (
            <motion.div 
              key={i} 
              animate={{ height: [10, 80, 20, 90, 10] }}
              transition={{ repeat: Infinity, duration: 1.5 + Math.random(), ease: "easeInOut" }}
              className="flex-1 bg-[#86BC25] rounded-t-full max-w-[6px]" 
            />
          ))}
        </div>
      </section>

      <section className="py-20 bg-gray-50/50">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {items.map((series, idx) => (
              <motion.div
                key={series.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onPodcastClick?.(series)}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 group cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={series.imageUrl} alt={series.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute bottom-6 left-6 flex items-center space-x-3">
                    <button 
                      onClick={(e) => togglePlay(e, series.id)}
                      className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-black hover:bg-white transition-colors"
                    >
                      {playingId === series.id ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" />}
                    </button>
                    <span className="text-white text-[10px] font-black uppercase tracking-widest">{playingId === series.id ? 'Now Playing' : 'Listen Now'}</span>
                  </div>
                </div>
                <div className="p-10 space-y-6">
                  <h3 className="text-2xl font-black uppercase tracking-tight leading-none group-hover:text-[#86BC25] transition-colors">{series.title}</h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed line-clamp-3">{series.description}</p>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <span className="text-[9px] text-gray-400 font-black uppercase tracking-widest">{series.category}</span>
                    <ArrowRight size={20} className="text-gray-300 group-hover:text-black group-hover:translate-x-2 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {playingId && activeEpisode && (
          <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="fixed bottom-0 left-0 right-0 z-[500] bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-4">
            <div className="container mx-auto max-w-[1800px] flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <img src={activeEpisode.imageUrl} className="w-14 h-14 rounded-lg object-cover" alt="" />
                <div className="hidden sm:block">
                  <h5 className="text-white font-black text-sm uppercase">{activeEpisode.title}</h5>
                  <p className="text-[#86BC25] text-[10px] font-bold uppercase">{activeEpisode.authorName || 'Vedartha Voice'}</p>
                </div>
              </div>
              <button onClick={(e) => togglePlay(e, playingId)} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
                <Pause size={24} fill="black" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PodcastsPage;
