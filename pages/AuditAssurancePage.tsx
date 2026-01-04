
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Linkedin, Shield } from 'lucide-react';
import RightRail from '../components/RightRail';

const AuditAssurancePage: React.FC = () => {
  const sections = [
    { id: 'hero', label: 'Overview' },
    { id: 'impact', label: 'Our People' },
    { id: 'services', label: 'Audit Services' },
    { id: 'thinking', label: 'Our Thinking' },
    { id: 'capabilities', label: 'AI Assurance' },
    { id: 'leadership', label: 'Leadership' }
  ];

  return (
    <div className="bg-white min-h-screen selection:bg-[#86BC25] selection:text-white">
      <RightRail sections={sections} />
      
      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-[85vh] w-full bg-black overflow-hidden flex items-center pt-[160px] pb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165833767-0274b27f28a0?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 grayscale" 
            alt="Audit" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10 flex flex-col lg:flex-row items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <nav className="flex items-center space-x-3 text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-12">
              <button onClick={() => window.location.hash = ''} className="hover:text-white transition-colors">Home</button>
              <span>/</span>
              <button onClick={() => window.location.hash = 'services'} className="hover:text-white transition-colors">Services</button>
              <span>/</span>
              <span className="text-white">Audit & Assurance</span>
            </nav>
            <h1 className="text-white text-[clamp(3.5rem,10vw,7.5rem)] font-black leading-[0.95] tracking-tighter mb-10">Audit</h1>
            <h2 className="text-3xl md:text-5xl font-light text-gray-300 mb-12 leading-tight tracking-tight">
              Advancing audit quality through <br /> <span className="font-black text-white">people, technology, and trust.</span>
            </h2>
            <button className="bg-[#1076A8] text-white px-12 py-5 rounded-sm font-black text-xs tracking-widest hover:brightness-110 transition-all flex items-center">
              <span>Contact us</span>
            </button>
          </motion.div>
          
          <div className="hidden lg:block relative">
            <div className="w-[450px] h-[450px] rounded-full border-2 border-white/10 flex items-center justify-center">
              <div className="w-[400px] h-[400px] rounded-full overflow-hidden border-8 border-white/5 relative z-10">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale" alt="Expert" />
              </div>
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-t-2 border-gray-500 rounded-full opacity-40"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATEMENT + IMAGE */}
      <section id="impact" className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
            <div className="lg:w-1/2 space-y-12">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">
                Our People. <br /> Your Audit. <br /> <span className="text-gray-400">Exceptional precision.</span>
              </h2>
              <div className="space-y-8 text-xl font-light text-gray-600 leading-relaxed max-w-xl">
                <p>Trust is the bedrock of global capital markets. We combine our technical excellence with the power of advanced cognitive technologies to deliver deeper insights.</p>
                <p>Our auditors move beyond compliance, identifying structural risks and opportunities that define the resilience of your enterprise.</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Office" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EXPLORE SERVICES */}
      <section id="services" className="py-32 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="text-center mb-24">
            <span className="text-[10px] font-black tracking-[0.5em] text-gray-400 mb-4 block uppercase">Capabilities</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Explore Audit Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Financial Statement Audit', desc: 'Rigorous validation of financial reporting accuracy.' },
              { title: 'Internal Controls & SOX', desc: 'Enhancing governance through structural oversight.' },
              { title: 'Non-Financial Assurance', desc: 'Objective validation of ESG and cultural metrics.' },
              { title: 'Audit Technology', desc: 'Proprietary AI platforms for real-time risk detection.' }
            ].map((s, i) => (
              <div key={i} className="bg-white p-12 group hover:bg-black hover:text-white transition-all duration-500 cursor-pointer border border-gray-100 shadow-sm">
                <h4 className="text-2xl font-black tracking-tight mb-6 group-hover:text-white transition-colors">{s.title}</h4>
                <p className="text-gray-500 text-sm font-light mb-12 group-hover:text-gray-400 transition-colors leading-relaxed">{s.desc}</p>
                <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest group-hover:text-[#86BC25]">
                  <span>Find out more</span> <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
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
            <h3 className="text-4xl font-black tracking-tighter uppercase">Our thinking</h3>
            <button onClick={() => window.location.hash = 'insights'} className="text-[10px] font-black tracking-widest text-gray-500 hover:text-black transition-colors uppercase">View all insights</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: 'Audit Quality Report 2024', type: 'Report', time: '15 min read', img: 'https://images.unsplash.com/photo-1554224155-1696413575b8?auto=format&fit=crop&q=80&w=500' },
              { title: 'Agentic AI in modern Audit', type: 'Perspective', time: '8 min read', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=500' },
              { title: 'The Evolving Role of Audit Committees', type: 'Article', time: '12 min read', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=500' },
              { title: 'Generative AI: Trust & Risk', type: 'Perspective', time: '10 min read', img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=500' }
            ].map((art, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden mb-6 rounded-sm">
                  <img src={art.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="" />
                </div>
                <span className="text-[9px] font-black text-gray-400 tracking-widest mb-3 block uppercase">{art.type}</span>
                <h4 className="text-lg font-black tracking-tight mb-4 group-hover:text-[#86BC25] transition-colors leading-tight uppercase">{art.title}</h4>
                <span className="text-[9px] font-bold text-gray-300 tracking-widest uppercase">{art.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED CAPABILITY STRIP */}
      <section id="capabilities" className="bg-black py-24 text-white overflow-hidden mb-12">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="lg:w-1/2 space-y-8">
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none uppercase">Artificial Intelligence <br /> <span className="text-gray-500">for Assurance</span></h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed max-w-xl">We are embedding specialized AI models across our global network to identify latent risks and automate complex data reconciliations with 100% coverage.</p>
              <button className="flex items-center space-x-4 text-white font-black tracking-widest text-[10px] group uppercase">
                <span>Learn more</span> <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform text-[#86BC25]" />
              </button>
            </div>
            <div className="lg:w-1/3 relative">
               <div className="aspect-square w-full max-w-[350px] border-4 border-white/5 rounded-full flex items-center justify-center p-8">
                 <div className="w-full h-full rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <Shield size={120} strokeWidth={0.5} className="text-gray-600" />
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: LEADERSHIP */}
      <section id="leadership" className="py-32 bg-white pb-48">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="max-w-sm">
            <span className="text-[10px] font-black tracking-[0.4em] text-gray-400 mb-12 block uppercase">Service Leadership</span>
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 rounded-full overflow-hidden grayscale">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" alt="Leader" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-black tracking-tight uppercase">Vikram Singhania</h4>
                <p className="text-xs text-gray-400 font-black tracking-widest uppercase">Head of Audit & Assurance, Global</p>
                <button className="text-gray-400 hover:text-[#0077B5] transition-colors pt-2"><Linkedin size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-6 text-center space-y-10">
           <h3 className="text-3xl font-light tracking-tighter uppercase">Ready to redefine <span className="font-black">transparency?</span></h3>
           <button onClick={() => window.location.hash = 'contact-us'} className="bg-[#1076A8] text-white px-16 py-5 rounded-sm font-black text-xs tracking-widest hover:brightness-110 transition-colors uppercase">Start the conversation</button>
        </div>
      </section>
    </div>
  );
};

export default AuditAssurancePage;
