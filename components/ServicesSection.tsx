
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  FileText, 
  AlertTriangle, 
  Briefcase, 
  Zap, 
  Scale, 
  Search, 
  Leaf, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { SERVICES } from '../constants';
import StickyHeader from './StickyHeader';

const SERVICE_IMAGES: Record<string, string> = {
  'Audit & Assurance': 'https://images.unsplash.com/photo-1454165833767-0274b27f28a0?auto=format&fit=crop&q=80&w=800',
  'Tax & Regulatory': 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
  'Risk Advisory': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
  'Deal Advisory': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
  'Consulting & Strategy': 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
  'Legal & Governance': 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
  'Forensic & Dispute': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
  'ESG & Sustainability': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800',
};

interface ServicesSectionProps {
  onNavigateToContact?: () => void;
  onServiceClick?: (path: string) => void;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigateToContact, onServiceClick }) => {
  const resolveServicePath = (title: string) => {
    const map: Record<string, string> = {
      'Audit & Assurance': 'audit-assurance',
      'Tax & Regulatory': 'tax-regulatory',
      'Risk Advisory': 'risk-advisory',
      'Deal Advisory & Transactions': 'deal-advisory',
      'Consulting & Strategy': 'consulting-strategy',
      'Legal & Governance': 'legal-governance',
      'Forensic & Dispute': 'forensic-dispute',
      'ESG & Sustainability': 'esg-sustainability'
    };
    return map[title] || 'home';
  };

  return (
    <section className="bg-white relative">
      <StickyHeader title="Our work" bgColor="bg-[#86BC25]" textColor="text-white" />
      
      <div className="py-24">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          
          <div className="flex flex-col lg:flex-row gap-20 mb-24 items-start">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-1/2"
            >
              <span className="text-[#86BC25] font-bold tracking-[0.4em] text-[10px] mb-8 block uppercase">
                Capabilities
              </span>
              <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-bold mb-10 leading-[0.9] tracking-tighter text-black uppercase">
                Solutions for a <br />
                <span className="text-gray-400 italic font-light">complex world.</span>
              </h2>
              <p className="text-xl text-gray-500 max-w-xl font-light leading-relaxed">
                We bring together the right people, technology, and insights to help you navigate uncertainty and achieve measurable, sustainable impact.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                onClick={() => onServiceClick?.(resolveServicePath(service.title))}
                className="group relative h-[500px] overflow-hidden bg-gray-900 cursor-pointer"
              >
                <div className="absolute inset-0 z-0">
                  <img 
                    src={SERVICE_IMAGES[service.title] || SERVICE_IMAGES['Audit & Assurance']} 
                    alt={service.title}
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000 ease-in-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                <div className="absolute inset-0 z-10 p-12 pb-36 flex flex-col justify-end">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="text-3xl font-bold mb-4 tracking-tighter text-white leading-none uppercase">
                      {service.title}
                    </h4>
                    <p className="text-gray-300 text-sm font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 mb-8 line-clamp-3">
                      {service.description}
                    </p>
                    <div className="flex items-center space-x-3 text-[#86BC25] font-bold tracking-widest text-[10px] uppercase">
                      <span>Explore service</span>
                      <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>

                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#86BC25] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-24 p-12 bg-black text-white rounded-sm flex flex-col md:flex-row items-center justify-between gap-12 group"
          >
            <div className="max-w-2xl text-left">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter uppercase">Ready to transform?</h3>
              <p className="text-gray-400 font-light text-lg">Partner with our global specialists to achieve measurable results and drive long-term value.</p>
            </div>
            <button 
              onClick={onNavigateToContact}
              className="whitespace-nowrap bg-[#1076A8] text-white px-12 py-5 rounded-full font-bold text-[10px] tracking-[0.3em] uppercase hover:brightness-110 transition-all flex items-center space-x-4 shadow-xl group-hover:scale-105 duration-300"
            >
              <span>Connect with an expert</span>
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
