
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2, Loader2 } from 'lucide-react';
import { ArticleCard } from '../types';

interface ReportsPageProps {
  items?: ArticleCard[];
  onReportClick?: (report: ArticleCard) => void;
}

const ReportsPage: React.FC<ReportsPageProps> = ({ items = [], onReportClick }) => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadComplete, setDownloadComplete] = useState<string | null>(null);

  const handleDownload = (e: React.MouseEvent, id: string, url?: string) => {
    e.stopPropagation();
    if (!url) return alert("PDF not available for this report.");
    setDownloadingId(id);
    setTimeout(() => {
      window.open(url, '_blank');
      setDownloadingId(null);
      setDownloadComplete(id);
      setTimeout(() => setDownloadComplete(null), 3000);
    }, 1500);
  };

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
              <span className="text-white">Reports</span>
            </nav>
            <h1 className="text-[clamp(2.5rem,10vw,8.5rem)] font-black leading-[0.85] tracking-tighter mb-12 uppercase">
              Knowledge <br /> <span className="text-gray-500">Base</span>
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-2xl leading-relaxed">
              Proprietary data, sector analysis, and strategic blueprints designed to empower boardroom decision-makers.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#86BC25]/5 blur-[150px] pointer-events-none" />
      </section>

      <section className="py-24 bg-gray-50/30">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {items.map((report, idx) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onReportClick?.(report)}
                className="bg-white rounded-sm border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute top-6 left-6"><span className="bg-black/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest px-3 py-1">{report.category}</span></div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                  <div className="flex-1 space-y-4">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{report.publishDate || 'New Release'} • Dynamic PDF</span>
                    <h3 className="text-2xl font-black tracking-tight group-hover:text-[#86BC25] transition-colors uppercase leading-none">{report.title}</h3>
                    <p className="text-sm text-gray-600 font-light leading-relaxed line-clamp-3">{report.description}</p>
                  </div>
                  <div className="mt-10 pt-8 border-t border-gray-50 flex items-center justify-between">
                    <button 
                      onClick={(e) => handleDownload(e, report.id, report.pdfUrl)} 
                      className={`flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest ${downloadComplete === report.id ? 'text-green-600' : 'text-black hover:text-[#86BC25]'}`}
                    >
                      {downloadingId === report.id ? <Loader2 size={16} className="animate-spin" /> : downloadComplete === report.id ? <CheckCircle2 size={16} /> : <Download size={16} />}
                      <span>{downloadingId === report.id ? 'Establishing Link...' : downloadComplete === report.id ? 'Vault Unlocked' : 'Download Report'}</span>
                    </button>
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

export default ReportsPage;
