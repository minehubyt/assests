
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronRight, ExternalLink, Shield, FileText, Lock, Scale, Info, CheckCircle2, ArrowUpCircle } from 'lucide-react';

const LEGAL_DOCS = [
  { id: 'acceptance', title: 'Acceptance of Terms', icon: <CheckCircle2 size={18} /> },
  { id: 'services', title: 'Professional Services', icon: <Shield size={18} /> },
  { id: 'ip', title: 'Intellectual Property', icon: <FileText size={18} /> },
  { id: 'privacy', title: 'Privacy & Data', icon: <Lock size={18} /> },
  { id: 'liability', title: 'Limitation of Liability', icon: <Scale size={18} /> },
  { id: 'network', title: 'Global Network', icon: <Info size={18} /> }
];

const LegalPage: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState('acceptance');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
      const sections = LEGAL_DOCS.map(doc => document.getElementById(doc.id));
      const scrollPos = window.scrollY + 200;
      sections.forEach(section => {
        if (section && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveDoc(section.id);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 120,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#86BC25] z-[300] origin-left" 
        style={{ scaleX }} 
      />

      <section className="bg-black text-white pt-[max(100px,15vh)] pb-20 overflow-hidden relative">
        <div className="container mx-auto px-[6vw] lg:px-[8vw] max-w-[1800px] relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-3 text-[10px] font-bold tracking-[0.4em] text-[#86BC25] mb-8">
              <span className="w-8 h-[1px] bg-[#86BC25]" />
              <span>Legal Governance</span>
            </div>
            <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-bold leading-[0.9] tracking-tighter mb-8">
              Terms of <br /> Use
            </h1>
            <p className="text-[clamp(1rem,1.8vw,1.4rem)] text-gray-400 font-light max-w-2xl leading-relaxed">
              Transparent, professional, and built on trust. These terms govern your engagement with the Vedartha Global digital ecosystem.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#86BC25]/5 blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      </section>

      <section className="py-20 relative">
        <div className="container mx-auto px-[6vw] lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row gap-16">
            <aside className="lg:w-[320px] hidden lg:block">
              <div className="sticky top-32 space-y-2">
                <p className="text-[10px] font-bold tracking-[0.3em] text-gray-400 mb-6">Document Sections</p>
                {LEGAL_DOCS.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => scrollToSection(doc.id)}
                    className={`w-full flex items-center space-x-4 px-6 py-4 rounded-xl transition-all duration-300 text-left group ${
                      activeDoc === doc.id 
                      ? 'bg-black text-white shadow-xl translate-x-2' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-black'
                    }`}
                  >
                    <span className={`${activeDoc === doc.id ? 'text-[#86BC25]' : 'text-gray-300 group-hover:text-black'}`}>
                      {doc.icon}
                    </span>
                    <span className="text-sm font-bold tracking-tight">{doc.title}</span>
                  </button>
                ))}
              </div>
            </aside>

            <div className="flex-1 lg:max-w-4xl space-y-24">
              {LEGAL_DOCS.map((doc, idx) => (
                <div key={doc.id} id={doc.id} className="scroll-mt-32">
                  <div className="flex items-center space-x-4 mb-8">
                    <span className="text-4xl font-bold text-gray-100">0{idx + 1}</span>
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">{doc.title}</h2>
                  </div>
                  <div className="prose prose-lg max-w-none text-gray-600 font-light leading-relaxed space-y-6">
                    <p>
                      Informational framework detailing our {doc.title.toLowerCase()} policy. Vedartha ensures all digital interactions are governed by rigorous professional standards.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalPage;
