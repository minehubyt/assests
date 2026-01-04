
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Users, Award, Shield, 
  Globe, TrendingUp, Heart, ChevronRight, 
  ChevronLeft, ArrowUp, Briefcase, GraduationCap 
} from 'lucide-react';

// Data for EVP Cards - Updated for Chartered Accountancy/Consulting context
const EVP_CARDS = [
  {
    title: "Global Client Impact",
    icon: Globe,
    points: [
      "Advise Fortune 500 companies on complex cross-border challenges",
      "Lead digital transformation in audit and financial advisory"
    ]
  },
  {
    title: "Partner-Track Leadership",
    icon: Users,
    points: [
      "Structured mentorship from Senior Partners and Directors",
      "Accelerated pathway to partnership for high-performing talent"
    ]
  },
  {
    title: "Performance & Rewards",
    icon: Award,
    points: [
      "Market-leading compensation and performance bonuses",
      "Sponsorship for advanced certifications (CPA, CFA, CISA)",
      "Global mobility opportunities across 150+ member firms"
    ]
  },
  {
    title: "Diversity & Inclusion",
    icon: Heart,
    points: [
      "Championing diverse perspectives in the boardroom",
      "Commitment to gender parity in leadership roles",
      "Inclusive culture fostering innovation and authentic selves"
    ]
  },
  {
    title: "Continuous Learning",
    icon: GraduationCap,
    points: [
      "Access to Vedartha University world-class curriculum",
      "Dedicated study leaves for professional examinations",
      "Exposure to emerging technologies in FinTech and AI"
    ]
  }
];

const CareersPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen font-sans text-gray-800 pt-[100px]">
      
      {/* 1. SUB-HEADER */}
      <div className="bg-[#e6e6e6] py-4 px-6 lg:px-[8vw] flex flex-col md:flex-row items-center justify-between sticky top-[100px] z-40 border-b border-white/10">
        <h1 className="text-2xl font-bold text-black mb-4 md:mb-0">Careers</h1>
        <div className="flex items-center gap-8 text-sm font-medium text-gray-700">
          <button className="hover:text-black font-bold transition-colors">Life at Vedartha</button>
          <button className="hover:text-black transition-colors">Students</button>
          <button className="hover:text-black transition-colors">Experienced</button>
          <button className="bg-[#1076A8] text-white px-6 py-2 rounded-full font-bold hover:brightness-110 transition-all shadow-md">
            Search Jobs
          </button>
        </div>
      </div>

      {/* 2. BREADCRUMBS & HERO TEXT */}
      <section className="bg-white py-12 px-6 lg:px-[8vw]">
        <div className="text-xs text-gray-500 mb-12">
          Home <span className="mx-2">›</span> Careers <span className="mx-2">›</span> Join Our Team
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <h2 className="text-5xl md:text-7xl font-light text-black tracking-tight leading-tight">
            Make your mark <br /><span className="font-bold">that matters.</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-md leading-relaxed">
            Join a network of global problem solvers. Apply your intellect to the world's most complex business challenges.
          </p>
        </div>
      </section>

      {/* 3. HERO IMAGE - Corporate/Professional */}
      <section className="w-full h-[70vh] overflow-hidden relative">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover object-center"
          alt="Vedartha Professional Team" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-16 left-[8vw] text-white max-w-2xl">
           <h3 className="text-4xl font-bold mb-4">Architects of Value</h3>
           <p className="text-lg font-light opacity-90">From audit innovation to strategic consulting, our people define our success.</p>
        </div>
      </section>

      {/* 5. EVP SECTION - Professional Services Context */}
      <section className="py-24 px-6 lg:px-[8vw] bg-white">
        <div className="max-w-[1600px] mx-auto">
          <div className="mb-20">
            <h3 className="text-4xl font-bold mb-6 text-black">A culture of professional excellence</h3>
            <p className="text-gray-600 max-w-5xl leading-relaxed text-lg font-light">
              Vedartha's talent philosophy is grounded in meritocracy and integrity. Whether you are an auditor ensuring capital market trust, a tax advisor navigating complex regulations, or a consultant driving strategy, we provide the platform for you to accelerate your career and become a leader in the profession.
            </p>
          </div>

          <h2 className="text-5xl font-bold mb-12 text-black">Your Value Proposition</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EVP_CARDS.map((card, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white border border-gray-100 rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all group h-full flex flex-col"
              >
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-[#1076A8] mb-8 group-hover:bg-[#1076A8] group-hover:text-white transition-colors duration-500">
                  <card.icon size={36} strokeWidth={1.5} />
                </div>
                <h4 className="text-xl font-bold mb-6 text-black">{card.title}</h4>
                <ul className="space-y-4 mt-auto">
                  {card.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start text-gray-500 text-sm leading-relaxed">
                      <span className="mr-3 mt-2 w-1.5 h-1.5 bg-gray-300 rounded-full shrink-0"></span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DIVERSITY IMAGES - Corporate Context */}
      <section className="py-12 px-6 lg:px-[8vw] bg-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="group cursor-pointer">
            <div className="rounded-sm overflow-hidden mb-6">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1000" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" alt="Women in Leadership" />
            </div>
            <p className="text-xl font-medium text-black">Women in Leadership</p>
          </div>
          <div className="group cursor-pointer">
            <div className="rounded-sm overflow-hidden mb-6">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1000" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" alt="Global Teams" />
            </div>
            <p className="text-xl font-medium text-black">Cross-Border Collaboration</p>
          </div>
        </div>
      </section>

      {/* 7. DIVERSITY TEXT & HIGHLIGHTS - Updated for CA Firm */}
      <section className="py-24 px-6 lg:px-[8vw] bg-white">
        <div className="max-w-[1600px] mx-auto">
          <h3 className="text-4xl md:text-5xl font-bold mb-12 max-w-4xl tracking-tight leading-tight">Empowering the next generation of financial leaders</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-24 text-gray-600 leading-relaxed text-lg font-light">
            <p>We believe that the highest quality audits and most innovative consulting solutions come from diverse teams. Vedartha provides equal opportunities for all professionals, regardless of background. We aim to achieve 40% female representation in Partnership roles by 2030.</p>
            <p>The professional services landscape is evolving. We are bridging the gap between traditional accountancy and modern digital fluency, requiring diverse skills from data scientists to ESG specialists alongside our Chartered Accountants.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-16 border-t border-gray-200 pt-20">
            <h2 className="text-5xl font-bold text-black md:w-1/3 tracking-tighter">Impact</h2>
            <ul className="md:w-2/3 space-y-8">
              {[
                "Signatory of the Global Principles for Gender Parity in Finance.",
                "Launched 'Vedartha Returnship' program for professionals re-entering the workforce after career breaks.",
                "Dedicated centers of excellence for sustainability and social impact consulting."
              ].map((item, i) => (
                <li key={i} className="flex items-start text-gray-600 text-lg font-light">
                  <span className="mr-4 mt-2.5 w-2 h-2 bg-gray-300 rounded-full shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. CTA CARD */}
      <section className="py-24 px-6 lg:px-[8vw] bg-white pb-32">
        <div className="max-w-[1600px] mx-auto bg-[#1a1a1a] rounded-[2rem] p-12 md:p-24 text-white flex flex-col lg:flex-row justify-between items-start lg:items-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Start your journey with Vedartha</h2>
            <p className="text-gray-400 mb-12 text-xl font-light">Whether you are a student, a graduate, or an experienced professional, discover the impact you can make.</p>
            <button className="bg-[#1076A8] text-white px-12 py-5 rounded-full font-bold hover:brightness-110 transition-all shadow-lg text-lg tracking-wide">
              Explore Open Roles
            </button>
          </div>
          
          <div className="mt-16 lg:mt-0 relative z-10 lg:text-right border-t lg:border-t-0 border-white/10 pt-8 lg:pt-0 w-full lg:w-auto">
            <p className="text-sm font-bold mb-4 text-gray-300 uppercase tracking-widest">Questions about applying?</p>
            <a href="#" className="inline-flex items-center text-lg font-bold border-b-2 border-[#1076A8] pb-1 hover:text-[#1076A8] transition-colors">
              Read our FAQ <ArrowRight className="ml-2" size={20}/>
            </a>
          </div>
        </div>
      </section>

      {/* Back to top button */}
      <div className="fixed bottom-10 left-10 z-50">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-14 h-14 bg-[#444] hover:bg-black text-white rounded-full flex items-center justify-center transition-all shadow-2xl"
        >
          <ArrowUp size={24} strokeWidth={3} />
        </button>
      </div>

    </div>
  );
};

export default CareersPage;
