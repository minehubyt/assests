
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: 'Featured Insight',
    headline: 'Scaling Generative AI: From hype to business value.',
    description: 'Explore our latest global survey on how enterprises are operationalizing AI to drive measurable performance improvements.',
    cta: 'Read the report',
    ctaColor: 'bg-[#1076A8]',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2070'
  },
  {
    id: 2,
    title: 'Sustainability',
    headline: 'Accelerating the transition to Net Zero.',
    description: 'Our global sustainability practice helps organizations integrate ESG into their core strategy to build long-term value.',
    cta: 'Explore perspectives',
    ctaColor: 'bg-[#1076A8]',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=2070'
  },
  {
    id: 3,
    title: 'Technology Trends',
    headline: 'Vedartha at CES 2026: Designing the next.',
    description: 'Join our specialists at the world’s most powerful tech event to explore the innovations defining the future of industry.',
    cta: 'Connect at CES',
    ctaColor: 'bg-[#1076A8]',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072'
  }
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="relative min-h-[100vh] w-full bg-black overflow-hidden flex flex-col">
      {/* Background Media */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={slide.image} 
            alt={slide.headline} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="flex-1 container mx-auto px-6 lg:px-[8vw] relative z-10 max-w-[1800px] flex flex-col justify-center pt-[140px] pb-24 md:pb-32">
        <div className="max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-[#86BC25] text-xs font-semibold tracking-[0.5em] mb-8 block drop-shadow-md">
                {slide.title}
              </span>
              
              <h1 className="text-white text-[clamp(2.2rem,7.5vw,5.5rem)] font-bold leading-[0.95] mb-8 tracking-tighter drop-shadow-2xl">
                {slide.headline}
              </h1>

              <p className="text-gray-200 text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed mb-12 max-w-2xl font-light opacity-90">
                {slide.description}
              </p>

              <div className="flex flex-col space-y-10 items-start">
                {/* Progress Indicators */}
                <div className="flex items-center space-x-10">
                  <div className="flex space-x-3">
                    {SLIDES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className="relative py-4"
                        aria-label={`Go to slide ${i + 1}`}
                      >
                        <div className={`h-1 rounded-full transition-all duration-500 overflow-hidden bg-white/20 ${
                          current === i ? 'w-20' : 'w-10'
                        }`}>
                          {current === i && (
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 10, ease: "linear" }}
                              className="h-full bg-[#86BC25]"
                            />
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="text-white/60 text-[10px] font-semibold tracking-[0.4em] bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                    <span className="text-white">0{current + 1}</span> <span className="mx-1 opacity-40">/</span> 0{SLIDES.length}
                  </div>
                </div>

                {/* CTA Button - Pill Shape - ALWAYS BLUE */}
                <button className={`bg-[#1076A8] text-white px-12 py-5 rounded-full font-bold text-[10px] tracking-[0.2em] uppercase transition-all duration-300 shadow-2xl flex items-center group hover:scale-105 active:scale-95`}>
                  <span>{slide.cta}</span>
                  <ExternalLink size={16} className="ml-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Hero;
