
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Globe, Menu, X, ChevronDown, ChevronRight, Mail, User, ArrowRight } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  currentView: string;
  onLogoClick?: () => void;
  onLinkClick?: (path: string) => void;
}

const COUNTRIES = [
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'UK' },
  { name: 'India', code: 'IN' },
  { name: 'Germany', code: 'DE' },
  { name: 'Singapore', code: 'SG' },
  { name: 'Australia', code: 'AU' },
  { name: 'Canada', code: 'CA' },
  { name: 'Japan', code: 'JP' }
];

const INSIGHTS_NAV = [
  { label: 'HOME', href: 'home' },
  { label: 'REPORTS', href: 'reports' },
  { label: 'PODCAST', href: 'podcasts' },
  { label: 'CASE STUDY', href: 'case-studies' },
  { label: 'ARTICLES', href: 'articles' },
];

const Header: React.FC<HeaderProps> = ({ currentView, onLogoClick, onLinkClick }) => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showRegionSelector, setShowRegionSelector] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  
  const isInsightsView = ['insights', 'insight-post', 'reports', 'podcasts', 'articles', 'case-studies'].includes(currentView);
  const insightsLogo = "https://res.cloudinary.com/dtgufvwb5/image/upload/v1767496893/Copy_of_Vedartha_Global_Consultancy_LOGO_uszsmg.png";
  const standardLogo = "https://res.cloudinary.com/dtgufvwb5/image/upload/v1765436446/Vedartha_Global_Consultancy_LOGO-removebg-preview_xt90yx.png";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (regionRef.current && !regionRef.current.contains(event.target as Node)) {
        setShowRegionSelector(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const currentNavData = NAV_ITEMS.find(item => item.label === activeTab);

  const openInNewTab = (path: string) => {
    const url = window.location.origin + window.location.pathname + '#' + path;
    window.open(url, '_blank');
  };

  const handleLogoClick = () => {
    setMobileMenuOpen(false);
    setActiveTab(null);
    if (isInsightsView) {
      openInNewTab('home');
    } else {
      onLinkClick?.('home');
    }
  };

  return (
    <div className="relative z-[250]">
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-[250] transition-all duration-500 ease-[0.16,1,0.3,1] flex items-center border-b h-[100px] ${
          scrolled 
          ? 'bg-[#000000] border-white/10 shadow-lg' 
          : 'bg-[#000000] border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-[4vw] flex items-center justify-between max-w-[2200px] h-full">
          
          {/* LEFT SECTION */}
          <div className="flex items-center h-full">
            {isInsightsView && (
              <>
                <button 
                  className="text-white p-2 hover:bg-white/5 rounded-sm transition-all mr-6"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <Menu size={24} strokeWidth={1.5} />
                </button>
                <div className="h-8 w-[1px] bg-white/20 mr-6" />
              </>
            )}
            
            <div 
              onClick={handleLogoClick}
              className="flex items-center cursor-pointer flex-shrink-0 py-2"
            >
              <img 
                src={isInsightsView ? insightsLogo : standardLogo} 
                alt="Vedartha" 
                className={`w-auto object-contain transition-all duration-500 ${
                  isInsightsView 
                    ? 'h-[80px]' 
                    : 'h-14 brightness-0 invert' 
                }`}
              />
            </div>
          </div>

          {/* CENTER: Main Nav */}
          <nav className="hidden lg:flex items-center space-x-12 h-full ml-12">
            {isInsightsView ? (
              INSIGHTS_NAV.map((item) => (
                <button 
                  key={item.label}
                  onClick={() => {
                    if (item.label === 'HOME') openInNewTab('home');
                    else onLinkClick?.(item.href);
                  }}
                  className="text-white/80 hover:text-white transition-all text-[12px] font-black tracking-[0.15em] uppercase hover:scale-105 duration-300"
                >
                  {item.label}
                </button>
              ))
            ) : (
              NAV_ITEMS.map((item) => (
                <div 
                  key={item.label} 
                  className="relative h-full flex items-center"
                  onMouseEnter={() => {
                    if (item.children) {
                      setActiveTab(item.label);
                      setActiveSectionIdx(0);
                    }
                  }}
                >
                  <button 
                    onClick={() => {
                      if (item.label === 'Our Thinking') {
                        openInNewTab('insights');
                      } else {
                        onLinkClick?.(item.href);
                      }
                    }}
                    className={`flex items-center space-x-2 transition-all duration-300 h-full text-[14px] font-medium ${
                      activeTab === item.label ? 'text-white' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} strokeWidth={2.5} className={`transition-transform duration-300 ${activeTab === item.label ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              ))
            )}
          </nav>

          {/* RIGHT: Utilities */}
          <div className="flex items-center space-x-6 h-full ml-auto">
            <button className="flex items-center space-x-2 text-white hover:text-white/80 transition-colors py-2 group">
              <Search size={22} strokeWidth={2} className="group-hover:scale-110 transition-transform" />
              {!isInsightsView && <span className="text-[13px] font-medium hidden xl:block">Search</span>}
            </button>

            {!isInsightsView && (
              <>
                <div className="relative h-full flex items-center" ref={regionRef}>
                  <button 
                    onClick={() => setShowRegionSelector(!showRegionSelector)}
                    className="flex items-center space-x-2 text-white hover:text-white/80 transition-colors py-2"
                  >
                    <Globe size={20} strokeWidth={1.5} />
                    <span className="text-[13px] font-medium hidden xl:block">Global - EN</span>
                    <ChevronDown size={14} strokeWidth={2} className={`transition-transform duration-300 ${showRegionSelector ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showRegionSelector && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-0 w-64 bg-[#111111] border border-white/10 rounded-sm shadow-2xl overflow-hidden py-4"
                      >
                        {COUNTRIES.map(country => (
                          <button 
                            key={country.code}
                            className="w-full text-left px-6 py-3 text-xs text-gray-300 hover:bg-white/5 transition-all flex items-center justify-between group"
                            onClick={() => setShowRegionSelector(false)}
                          >
                            <span className="font-bold uppercase tracking-widest group-hover:text-white transition-colors">{country.name}</span>
                            <span className="text-[10px] opacity-40">{country.code}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button onClick={() => onLinkClick?.('contact-us')} className="text-white hover:text-white/80 transition-colors py-2 hover:scale-110 duration-300">
                  <Mail size={22} strokeWidth={1.5} />
                </button>

                <button onClick={() => onLinkClick?.('admin')} className="text-white hover:text-white/80 transition-colors py-2 hover:scale-110 duration-300">
                  <User size={22} strokeWidth={1.5} />
                </button>

                <button 
                  className="lg:hidden text-white p-2 hover:bg-white/5 rounded-sm transition-all ml-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <Menu size={26} />
                </button>
              </>
            )}

            {isInsightsView && (
              <>
                <div className="h-6 w-[1px] bg-white/20 mx-2" />
                <button className="text-white text-[11px] font-black uppercase tracking-widest hover:text-[#86BC25] transition-colors flex items-center space-x-2 px-2">
                  <span>FOR YOU</span>
                  <ChevronDown size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: isInsightsView ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isInsightsView ? '-100%' : '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-0 z-[248] bg-black text-white overflow-y-auto ${isInsightsView ? 'w-full md:w-[450px]' : 'w-full'}`}
          >
            {isInsightsView ? (
              <div className="pt-24 px-10 pb-20 space-y-16">
                <button onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                  <X size={32} strokeWidth={1.5} />
                </button>
                <div className="space-y-2">
                  <p className="text-[10px] font-black text-[#86BC25] tracking-[0.5em] mb-10 uppercase">Insights Journal</p>
                  <div className="flex flex-col space-y-6">
                    {INSIGHTS_NAV.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => { 
                          setMobileMenuOpen(false); 
                          if (item.label === 'HOME') openInNewTab('home');
                          else onLinkClick?.(item.href); 
                        }}
                        className="group flex items-center justify-between py-2 border-b border-white/5 text-left"
                      >
                        <span className="text-3xl font-black tracking-tighter uppercase group-hover:text-[#86BC25] transition-colors">{item.label}</span>
                        <ArrowRight size={24} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-[#86BC25]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pt-32 px-10 pb-20 space-y-12">
                <button onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-8 text-white">
                  <X size={32} strokeWidth={1.5} />
                </button>
                <div className="space-y-8">
                  <p className="text-[10px] font-black text-gray-500 tracking-[0.4em] mb-10 uppercase">Main Navigation</p>
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => { 
                        setMobileMenuOpen(false); 
                        if (item.label === 'Our Thinking') openInNewTab('insights');
                        else onLinkClick?.(item.href); 
                      }}
                      className="w-full text-left text-4xl font-black tracking-tighter hover:text-[#86BC25] transition-colors py-2 flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ChevronRight size={24} className="text-white/10" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP MEGAMENU */}
      <AnimatePresence>
        {activeTab && !isInsightsView && currentNavData?.children && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onMouseLeave={() => setActiveTab(null)}
            className="hidden lg:block fixed top-[100px] left-0 right-0 z-[245] bg-[#000000] text-white border-b border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="max-w-[2200px] mx-auto w-full flex min-h-[480px]">
              <div className="w-[380px] bg-[#0c0c0c] py-14 shrink-0 border-r border-white/5">
                {(currentNavData.children.sections || []).map((section, idx) => (
                  <button
                    key={section.title}
                    onMouseEnter={() => setActiveSectionIdx(idx)}
                    className={`w-full flex items-center justify-between px-12 py-6 text-left transition-all duration-300 ${
                      activeSectionIdx === idx ? 'bg-white/5 text-white font-bold' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    <span className="text-[13px] tracking-[0.1em] uppercase">{section.title}</span>
                    <ChevronRight size={16} className={`${activeSectionIdx === idx ? 'opacity-100' : 'opacity-0'} transition-all`} />
                  </button>
                ))}
              </div>

              <div className="flex-1 px-24 py-16 bg-[#000000]">
                <div className="grid grid-cols-2 gap-x-24 gap-y-10">
                  {(currentNavData.children.sections[activeSectionIdx]?.items || []).map((subItem) => (
                    <button
                      key={subItem.label}
                      onClick={() => {
                        onLinkClick?.(subItem.href);
                        setActiveTab(null);
                      }}
                      className="group flex items-center text-left py-4 border-b border-white/10"
                    >
                      <span className="text-[17px] font-light text-white/60 group-hover:text-white group-hover:pl-6 transition-all duration-500">
                        {subItem.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
