
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, FileText, ChevronRight } from 'lucide-react';

interface Section {
  id: string;
  label: string;
}

interface RightRailProps {
  sections?: Section[];
}

const DEFAULT_SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'impact', label: 'Our Impact' },
  { id: 'services', label: 'Our Services' },
  { id: 'thinking', label: 'Our Thinking' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'leadership', label: 'Leadership' }
];

const RightRail: React.FC<RightRailProps> = ({ sections = DEFAULT_SECTIONS }) => {
  const [activeId, setActiveId] = useState<string>(sections[0].id);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveId(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100, // Offset for header
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[200] hidden xl:flex flex-col items-end gap-6">
      {/* Navigation Pill */}
      <motion.div 
        className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden relative"
        initial={{ width: '60px' }}
        animate={{ width: isHovered ? '240px' : '60px' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="py-8 px-0 flex flex-col items-center relative">
          
          {/* Content Container */}
          <div className="flex flex-col w-full px-6">
            
            <AnimatePresence>
              {isHovered && (
                <motion.div 
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -5 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="mb-6 whitespace-nowrap"
                >
                  <span className="text-xs text-black font-black uppercase tracking-widest">Jump to</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative flex flex-col gap-5">
              {/* Vertical Line */}
              <div className={`absolute right-[5px] top-2 bottom-2 w-[1px] bg-gray-200 transition-all duration-300 ${isHovered ? '' : 'right-1/2 translate-x-1/2'}`} />

              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className="group flex items-center justify-between w-full relative z-10"
                >
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`text-sm font-medium mr-4 text-left transition-colors duration-200 ${
                          activeId === section.id ? 'text-[#86BC25] font-bold' : 'text-gray-500 group-hover:text-gray-800'
                        }`}
                      >
                        {section.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  
                  <div className={`transition-all duration-500 flex-shrink-0 ${isHovered ? '' : 'mx-auto'}`}>
                    <div 
                      className={`rounded-full transition-all duration-500 border-2 border-white ${
                        activeId === section.id 
                          ? 'w-3.5 h-3.5 bg-[#86BC25] scale-110 shadow-md ring-2 ring-[#86BC25]/20' 
                          : 'w-3.5 h-3.5 bg-gray-300 group-hover:bg-gray-400'
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Utilities - Expanded Pills - Blue Buttons */}
      <div className="flex flex-col gap-3 items-end">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.hash = 'contact-us'}
          className="bg-[#1076A8] text-white pl-6 pr-4 py-3 rounded-full shadow-[0_8px_30px_rgba(16,118,168,0.2)] flex items-center gap-3 font-bold text-[11px] uppercase tracking-widest group transition-all"
        >
          <span>Contact Us</span>
          <Phone size={16} className="text-white" />
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.hash = 'rfp'}
          className="bg-[#1076A8] text-white pl-6 pr-4 py-3 rounded-full shadow-[0_8px_30px_rgba(16,118,168,0.2)] flex items-center gap-3 font-bold text-[11px] uppercase tracking-widest group transition-all"
        >
          <span>Submit RFP</span>
          <FileText size={16} className="text-white" />
        </motion.button>
      </div>
    </div>
  );
};

export default RightRail;
