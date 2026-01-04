
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Share2, Facebook, Linkedin, Mail, Twitter } from 'lucide-react';

const PurposeValuesPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-black min-h-[50vh] flex flex-col justify-center text-white pt-[clamp(120px,18vh,160px)] pb-16 md:pb-24">
        <div className="container mx-auto px-[6vw] lg:px-[8vw] max-w-[1600px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <nav className="flex items-center space-x-3 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-10">
                <button onClick={() => window.location.hash = ''} className="hover:text-white transition-colors">Home</button>
                <span>/</span>
                <button onClick={() => window.location.hash = 'about'} className="hover:text-white transition-colors">Who we are</button>
                <span>/</span>
                <span className="text-white">Purpose & Values</span>
              </nav>
              <h1 className="text-[clamp(2.5rem,10vw,8.5rem)] font-bold leading-[0.85] tracking-tighter mb-8">
                Purpose and <br /> values
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(4rem,10vw,8rem)] bg-white border-b border-gray-100">
        <div className="container mx-auto px-[6vw] lg:px-[8vw] max-w-[1600px]">
          <div className="max-w-4xl">
            <p className="text-[clamp(1.5rem,3.5vw,2.5rem)] font-light leading-tight text-black mb-16">
              At Vedartha, our purpose is to make an impact that matters.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PurposeValuesPage;
