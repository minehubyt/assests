
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Linkedin, ShieldAlert } from 'lucide-react';
import RightRail from '../components/RightRail';

const RiskAdvisoryPage: React.FC = () => {
  const sections = [
    { id: 'hero', label: 'Overview' },
    { id: 'impact', label: 'Resilience' },
    { id: 'services', label: 'Risk Solutions' },
    { id: 'thinking', label: 'Insights' },
    { id: 'capabilities', label: 'Digital Risk' },
    { id: 'leadership', label: 'Leadership' }
  ];

  return (
    <div className="bg-white min-h-screen selection:bg-[#1076A8] selection:text-white">
      <RightRail sections={sections} />
      
      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-[85vh] w-full bg-black overflow-hidden flex items-center pt-[160px] pb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30 grayscale" 
            alt="Risk" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10 flex flex-col lg:flex-row items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <nav className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.4em] text-[#1076A8] mb-12">
              <span>What we do</span> <ChevronRight size={10} /> <span>Services</span> <ChevronRight size={10} /> <span>Risk</span>
            </nav>
            <h1 className="text-white text-[clamp(3.5rem,10vw,7.5rem)] font-black leading-[0.95] tracking-tighter mb-10">Risk Advisory</h1>
            <h2 className="text-3xl md:text-5xl font-light text-gray-300 mb-12 leading-tight tracking-tight">
              Anticipate uncertainty. <br /> <span className="font-black text-white">Protect organizational value.</span>
            </h2>
            <button className="bg-[#1076A8] text-black px-12 py-5 rounded-sm font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center">
              <span>CONTACT US</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: STATEMENT + IMAGE */}
      <section id="impact" className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="lg:w-1/2 space-y-12">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                Risk is inevitable. <br /> <span className="text-[#1076A8]">Failure is optional.</span>
              </h2>
              <div className="space-y-8 text-xl font-light text-gray-600 leading-relaxed max-w-xl">
                <p>In a volatile global economy, resilience is a competitive advantage. We help boards and executives navigate the multi-layered organisational risks of the digital age.</p>
                <p>From cybersecurity to regulatory shifts, our advisory framework is built on clinical diagnostics and hyper-resilient solutions.</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Resilience" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EXPLORE SERVICES */}
      <section id="services" className="py-32 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="text-center mb-24">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#1076A8] mb-4 block">Risk Spectrum</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Risk Solutions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Enterprise Risk', desc: 'Unified framework for strategic risk management.' },
              { title: 'Regulatory Risk', desc: 'Navigating Statutory and Global compliance shifts.' },
              { title: 'Cyber & Technology', desc: 'Building Zero-Trust resilient digital architectures.' },
              { title: 'Internal Controls', desc: 'Optimizing operational integrity and oversight.' }
            ].map((s, i) => (
              <div key={i} className="bg-white p-12 group hover:bg-[#1076A8] transition-all duration-500 cursor-pointer border border-gray-100 shadow-sm">
                <h4 className="text-2xl font-black tracking-tight mb-6 transition-colors">{s.title}</h4>
                <p className="text-gray-500 text-sm font-light mb-12 group-hover:text-black/70 transition-colors leading-relaxed">{s.desc}</p>
                <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest group-hover:text-black">
                  <span>Explore Risk Detail</span> <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR THINKING */}
      <section id="thinking" className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex justify-between items-end mb-16 border-b border-gray-100 pb-8">
            <h3 className="text-4xl font-black tracking-tighter">Our thinking</h3>
            <button className="text-[10px] font-black uppercase tracking-widest text-[#1076A8] hover:text-black transition-colors">Risk Insights</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: 'Global Risk Heatmap 2025', type: 'Report', time: '20 min read', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500' },
              { title: 'Cyber Resilience Strategy', type: 'Perspective', time: '12 min read', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=500' },
              { title: 'The Future of Internal Audit', type: 'Article', time: '15 min read', img: 'https://images.unsplash.com/photo-1454165833767-0274b27f28a0?auto=format&fit=crop&q=80&w=500' },
              { title: 'Vendor Risk in AI Supply Chains', type: 'Perspective', time: '8 min read', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=500' }
            ].map((art, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-6 rounded-sm">
                  <img src={art.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="" />
                </div>
                <span className="text-[9px] font-black uppercase text-[#1076A8] tracking-widest mb-3 block">{art.type}</span>
                <h4 className="text-lg font-black tracking-tight mb-4 group-hover:text-[#1076A8] transition-colors leading-tight">{art.title}</h4>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{art.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED STRIP */}
      <section id="capabilities" className="bg-black py-24 text-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-1/2 space-y-8">
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">Digital Risk <br /> <span className="text-[#1076A8]">& Controls</span></h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed max-w-xl">Integrating automated diagnostic tools to monitor operational integrity 24/7 across the global digital perimeter.</p>
              <button className="flex items-center space-x-4 text-[#1076A8] font-black uppercase tracking-widest text-[10px] group">
                <span>View Framework</span> <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
            <div className="lg:w-1/3">
              <ShieldAlert size={150} strokeWidth={0.5} className="text-[#1076A8] mx-auto opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: LEADERSHIP */}
      <section id="leadership" className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="max-w-sm">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-12 block">Service Leader</span>
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 rounded-full overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" alt="Leader" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black tracking-tight">Rajesh Malhotra</h4>
                <p className="text-xs text-[#1076A8] font-black uppercase tracking-widest">Global Risk Advisory Lead</p>
                <button className="text-gray-400 hover:text-[#0077B5] transition-colors pt-2"><Linkedin size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RiskAdvisoryPage;
