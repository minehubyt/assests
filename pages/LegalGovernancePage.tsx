import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Linkedin, Scale } from 'lucide-react';
import RightRail from '../components/RightRail';

const LegalGovernancePage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen selection:bg-[#86BC25] selection:text-white">
      <RightRail />
      
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] w-full bg-black overflow-hidden flex items-center pt-[160px] pb-24">
        <div className="absolute inset-0 z-0 text-white/5 flex items-center justify-center pointer-events-none">
          <Scale size={800} strokeWidth={0.1} />
        </div>

        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10 flex flex-col lg:flex-row items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <nav className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.4em] text-[#86BC25] mb-12">
              <span>What we do</span> <ChevronRight size={10} /> <span>Services</span> <ChevronRight size={10} /> <span>Legal</span>
            </nav>
            <h1 className="text-white text-[clamp(3.5rem,10vw,7.5rem)] font-black leading-[0.95] tracking-tighter mb-10">Legal & Governance</h1>
            <h2 className="text-3xl md:text-5xl font-light text-gray-300 mb-12 leading-tight tracking-tight">
              Law that enables growth, <br /> <span className="font-black text-white">not just compliance.</span>
            </h2>
            <button className="bg-[#86BC25] text-black px-12 py-5 rounded-sm font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center">
              <span>CONTACT US</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: STATEMENT + IMAGE */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="lg:w-1/2 space-y-12">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                Strong governance is <br /> <span className="text-[#86BC25]">silent strength.</span>
              </h2>
              <div className="space-y-8 text-xl font-light text-gray-600 leading-relaxed max-w-xl">
                <p>Robust governance isn’t just about rules; it’s about institutional strength. We define the hierarchy of decision-making for complex global entities.</p>
                <p>Our legal frameworks are designed to survive high-stakes regulatory scrutiny while allowing for agile boardroom maneuvers.</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Governance" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EXPLORE SERVICES */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="text-center mb-24">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#86BC25] mb-4 block">Pillars of Authority</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Legal Capacities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Corporate Law', desc: 'Structuring decisions for complex global entities.' },
              { title: 'Regulatory Advisory', desc: 'Continuous monitoring of executive mandates.' },
              { title: 'Governance Frameworks', desc: 'Building institutional resilience from the top down.' },
              { title: 'Contract Structuring', desc: 'Precision-engineered agreements for global trade.' }
            ].map((s, i) => (
              <div key={i} className="bg-white p-12 group hover:bg-black hover:text-white transition-all duration-500 cursor-pointer border border-gray-100 shadow-sm">
                <h4 className="text-2xl font-black tracking-tight mb-6 transition-colors leading-none">{s.title}</h4>
                <p className="text-gray-500 text-sm font-light mb-12 group-hover:text-gray-400 transition-colors leading-relaxed">{s.desc}</p>
                <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest group-hover:text-[#86BC25]">
                  <span>Request Briefing</span> <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR THINKING */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex justify-between items-end mb-16 border-b border-gray-100 pb-8">
            <h3 className="text-4xl font-black tracking-tighter">Our thinking</h3>
            <button className="text-[10px] font-black uppercase tracking-widest text-[#86BC25] hover:text-black transition-colors">Governance Journals</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: 'Board Effectiveness 2025', type: 'Report', time: '20 min read', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=500' },
              { title: 'New Privacy Act v2.0', type: 'Perspective', time: '10 min read', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500' },
              { title: 'Governance Failures: Analysis', type: 'Article', time: '15 min read', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=500' },
              { title: 'Ethical Supply Chain Audits', type: 'Perspective', time: '12 min read', img: 'https://images.unsplash.com/photo-1454165833767-0274b27f28a0?auto=format&fit=crop&q=80&w=500' }
            ].map((art, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-6 rounded-sm">
                  <img src={art.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="" />
                </div>
                <span className="text-[9px] font-black uppercase text-[#86BC25] tracking-widest mb-3 block">{art.type}</span>
                <h4 className="text-lg font-black tracking-tight mb-4 group-hover:text-[#86BC25] transition-colors leading-tight">{art.title}</h4>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{art.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED STRIP */}
      <section className="bg-black py-24 text-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-1/2 space-y-8">
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">Digital Governance <br /> <span className="text-[#86BC25]">Solutions</span></h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed max-w-xl">Integrating automated oversight mechanisms to ensure board-level transparency across decentralized autonomous operations.</p>
              <button className="flex items-center space-x-4 text-[#86BC25] font-black uppercase tracking-widest text-[10px] group">
                <span>Request Demo</span> <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
            <div className="lg:w-1/3">
              <div className="w-full aspect-square border-2 border-[#86BC25]/30 rounded-3xl flex items-center justify-center p-12">
                 <div className="w-full h-full bg-[#86BC25]/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <Scale size={80} strokeWidth={1} className="text-[#86BC25]" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: LEADERSHIP */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="max-w-sm">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-12 block">Legal Head</span>
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 rounded-full overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" alt="Leader" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black tracking-tight">Meera Nair</h4>
                <p className="text-xs text-[#86BC25] font-black uppercase tracking-widest">Head of Legal & Governance</p>
                <button className="text-gray-400 hover:text-[#0077B5] transition-colors pt-2"><Linkedin size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalGovernancePage;