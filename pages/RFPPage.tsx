
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, CheckCircle2, ArrowRight, 
  ChevronDown, Upload, X, Paperclip, Loader2, AlertCircle, AlertTriangle,
  ShieldCheck, Zap, BarChart3, Scale, Briefcase, Globe,
  Terminal, User, Mail, Building2, MapPin, Layers, Send,
  Lock, ShieldAlert, Cpu
} from 'lucide-react';

interface RFPPageProps {
  onSubmit?: (data: any) => Promise<void>;
}

const COUNTRIES = [
  'United States', 'United Kingdom', 'India', 'Singapore', 'Australia', 
  'Germany', 'France', 'United Arab Emirates', 'Canada', 'Japan'
];

const SERVICE_OPTIONS = [
  { id: 'Audit & Assurance', icon: ShieldCheck, desc: 'Strengthening trust in global capital markets.', tint: 'text-blue-400' },
  { id: 'Consulting', icon: Zap, desc: 'Enterprise transformation through tech orchestration.', tint: 'text-yellow-400' },
  { id: 'Risk Advisory', icon: ShieldAlert, desc: 'Resilience frameworks for a volatile world.', tint: 'text-red-400' },
  { id: 'Tax & Legal', icon: Scale, desc: 'Statutory precision across 150+ jurisdictions.', tint: 'text-[#1076A8]' },
  { id: 'Financial Advisory', icon: Briefcase, desc: 'Boardroom-level confidence in M&A strategy.', tint: 'text-purple-400' },
  { id: 'Digital Engineering', icon: Cpu, desc: 'Bespoke AI and Cloud-Native architectures.', tint: 'text-cyan-400' }
];

const RFPPage: React.FC<RFPPageProps> = ({ onSubmit }) => {
  const [step, setStep] = useState( step => 1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    serviceLine: '',
    otherService: '',
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    jobTitle: '',
    country: 'India',
    projectOverview: '',
    consent: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    if (error) setError(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      setTimeout(() => {
        const newFileNames = Array.from(files).map((f: File) => f.name);
        setUploadedFiles(prev => [...prev, ...newFileNames]);
        setIsUploading(false);
      }, 1500);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent || !formData.projectOverview) return;
    
    setIsSubmitting(true);
    setError(null);

    try {
      if (onSubmit) {
        await onSubmit({
          ...formData,
          supportingDocuments: uploadedFiles,
          submittedAt: new Date().toISOString(),
          channel: 'High-Impact RFP Portal'
        });
      }
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError("Communication failed. Transmission node unreachable. Please retry or use direct email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStep1Valid = formData.serviceLine !== '';
  const isStep2Valid = formData.firstName && formData.lastName && formData.email && formData.company;

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.4 } }
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#050505] min-h-screen flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="text-center max-w-2xl bg-white/5 p-16 rounded-[3rem] border border-white/10 backdrop-blur-xl"
        >
          <div className="w-24 h-24 bg-[#1076A8] rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_60px_rgba(16,118,168,0.4)]">
            <Send size={40} className="text-white" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter leading-[0.9]">Transmission <br/> complete.</h1>
          <p className="text-gray-400 text-xl font-light mb-12 max-w-md mx-auto">
            Your strategic proposal for <span className="text-[#1076A8] font-bold">{formData.serviceLine}</span> has been securely routed to our global desk.
          </p>
          <button 
            onClick={() => window.location.hash = ''} 
            className="group flex items-center space-x-4 mx-auto bg-white text-black px-12 py-5 rounded-full font-bold text-xs tracking-widest hover:bg-[#1076A8] hover:text-white transition-all"
          >
            <span>Return to hub</span>
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen flex flex-col lg:flex-row pt-[100px] selection:bg-[#1076A8] selection:text-white">
      
      <div className="lg:w-[450px] bg-black shrink-0 relative overflow-hidden flex flex-col justify-between p-12 lg:p-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#1076A8]/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10 space-y-12">
          <div className="flex items-center space-x-3">
            <span className="w-10 h-[2px] bg-[#1076A8]" />
            <span className="text-[#1076A8] font-bold tracking-[0.4em] text-[10px]">Secure proposal node</span>
          </div>

          <div className="space-y-6">
            <h1 className="text-6xl font-bold text-white tracking-tighter leading-[0.85]">
              Scale <br /> with <br /> <span className="text-[#1076A8]">intent.</span>
            </h1>
            <p className="text-gray-400 font-light text-lg leading-relaxed max-w-xs">
              Bridge the gap between vision and industrial-scale execution through our global network.
            </p>
          </div>

          <div className="pt-12 space-y-8">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#1076A8] border border-white/10">
                <Lock size={20} />
              </div>
              <div>
                <h4 className="text-white text-[10px] font-bold tracking-widest">End-to-end encryption</h4>
                <p className="text-gray-500 text-[9px] font-bold mt-1">Status: active</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-[#1076A8] border border-white/10">
                <Globe size={20} />
              </div>
              <div>
                <h4 className="text-white text-[10px] font-bold tracking-widest">Global reach</h4>
                <p className="text-gray-500 text-[9px] font-bold mt-1">Nodes: 150+ markets</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 pt-20 border-t border-white/10">
           <div className="text-[9px] font-bold tracking-[0.6em] text-gray-700">© 2026 Vedartha Global</div>
        </div>
      </div>

      <div className="flex-1 bg-white p-8 lg:p-24 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto w-full">
          
          <div className="mb-24 flex items-end justify-between border-b border-gray-100 pb-12">
            <div className="space-y-4">
              <span className="text-[#1076A8] font-bold tracking-[0.3em] text-[10px] block">Transmission progress</span>
              <div className="flex items-baseline space-x-3">
                <h3 className="text-6xl font-bold text-black tracking-tighter">0{step}</h3>
                <span className="text-gray-300 text-2xl font-light">/ 03</span>
              </div>
            </div>
            <div className="hidden md:flex gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1 transition-all duration-700 ${step === i ? 'w-12 bg-[#1076A8]' : 'w-4 bg-gray-100'}`} />
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="st1" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="space-y-16">
                  <div className="space-y-4">
                    <h2 className="text-4xl lg:text-5xl font-bold text-black tracking-tighter leading-[0.9]">Select your <br /> mission scope.</h2>
                    <p className="text-gray-400 text-lg font-light">Identify the core practice area for your engagement.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SERVICE_OPTIONS.map((opt) => (
                      <button 
                        key={opt.id} 
                        type="button" 
                        onClick={() => setFormData({...formData, serviceLine: opt.id})}
                        className={`p-10 text-left border-2 rounded-[2rem] transition-all duration-500 flex flex-col justify-between h-72 relative group ${
                          formData.serviceLine === opt.id 
                          ? 'border-black bg-black text-white shadow-2xl shadow-black/20 translate-y-[-8px]' 
                          : 'border-gray-50 bg-gray-50/30 hover:border-gray-200'
                        }`}
                      >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors mb-6 ${
                          formData.serviceLine === opt.id ? 'bg-[#1076A8] text-white' : 'bg-white text-gray-300 group-hover:text-[#1076A8] shadow-sm'
                        }`}>
                          <opt.icon size={28} />
                        </div>
                        <div>
                          <h4 className="text-2xl font-bold tracking-tight mb-2 leading-none">{opt.id}</h4>
                          <p className={`text-sm font-light leading-snug ${formData.serviceLine === opt.id ? 'text-gray-400' : 'text-gray-400'}`}>{opt.desc}</p>
                        </div>
                        {formData.serviceLine === opt.id && (
                          <motion.div layoutId="check" className="absolute top-8 right-8 text-[#1076A8]"><CheckCircle2 size={24} /></motion.div>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="pt-10">
                    <button 
                      type="button" 
                      disabled={!isStep1Valid}
                      onClick={() => setStep(2)}
                      className="bg-black text-white px-16 py-7 rounded-full font-bold text-xs tracking-[0.3em] hover:bg-[#1076A8] hover:text-white transition-all flex items-center shadow-2xl disabled:opacity-10 group"
                    >
                      <span>Proceed to credentials</span>
                      <ArrowRight size={20} className="ml-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="st2" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="space-y-16">
                  <div className="space-y-4">
                    <h2 className="text-4xl lg:text-5xl font-bold text-black tracking-tighter leading-[0.9]">Establish <br /> identity.</h2>
                    <p className="text-gray-400 text-lg font-light">Details are processed under strict global privacy protocols.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                    <div className="group relative">
                      <label className="text-[10px] font-bold tracking-widest text-gray-400 group-focus-within:text-[#1076A8] transition-colors mb-4 block">Lead partner name</label>
                      <input 
                        type="text" 
                        name="firstName" 
                        placeholder="First Name" 
                        required 
                        value={formData.firstName} 
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-100 py-4 text-2xl font-light outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div className="group relative pt-[2.1rem]">
                      <input 
                        type="text" 
                        name="lastName" 
                        placeholder="Last Name" 
                        required 
                        value={formData.lastName} 
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-100 py-4 text-2xl font-light outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div className="md:col-span-2 group relative">
                      <label className="text-[10px] font-bold tracking-widest text-gray-400 group-focus-within:text-[#1076A8] transition-colors mb-4 block">Organization / enterprise</label>
                      <div className="flex items-center">
                        <Building2 className="mr-6 text-gray-200 group-focus-within:text-[#1076A8] transition-colors" size={24} />
                        <input 
                          type="text" 
                          name="company" 
                          placeholder="Legal Entity Name" 
                          required 
                          value={formData.company} 
                          onChange={handleChange}
                          className="w-full bg-transparent border-b-2 border-gray-100 py-4 text-2xl font-light outline-none focus:border-black transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-12 flex items-center space-x-12">
                    <button type="button" onClick={() => setStep(1)} className="text-[10px] font-bold tracking-widest text-gray-300 hover:text-black transition-colors flex items-center group">
                      <ChevronRight size={14} className="rotate-180 mr-2 group-hover:translate-x-[-4px] transition-transform" /> <span>Back</span>
                    </button>
                    <button 
                      type="button" 
                      disabled={!isStep2Valid}
                      onClick={() => setStep(3)}
                      className="bg-black text-white px-16 py-7 rounded-full font-bold text-xs tracking-[0.3em] hover:bg-[#1076A8] hover:text-white transition-all flex items-center shadow-2xl disabled:opacity-10 group"
                    >
                      <span>Define requirements</span>
                      <ArrowRight size={20} className="ml-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="st3" variants={containerVariants} initial="hidden" animate="visible" exit="exit" className="space-y-16">
                  <div className="space-y-4">
                    <h2 className="text-4xl lg:text-5xl font-bold text-black tracking-tighter leading-[0.9]">Project <br /> intelligence.</h2>
                    <p className="text-gray-400 text-lg font-light">Outline the scale and complexity of your strategic requirements.</p>
                  </div>

                  <div className="space-y-6">
                    <label className="text-[10px] font-bold tracking-widest text-gray-400 block">Mission briefing</label>
                    <textarea 
                      required 
                      name="projectOverview" 
                      rows={6} 
                      value={formData.projectOverview} 
                      onChange={handleChange}
                      placeholder="Briefly describe the desired industrial impact and key challenges..."
                      className="w-full bg-gray-50 border-2 border-gray-100 rounded-[2.5rem] p-10 text-xl font-light outline-none focus:border-[#1076A8] focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <div className="pt-12 flex items-center space-x-12">
                    <button type="button" disabled={isSubmitting} onClick={() => setStep(2)} className="text-[10px] font-bold tracking-widest text-gray-300 hover:text-black transition-colors flex items-center group">
                      <ChevronRight size={14} className="rotate-180 mr-2 group-hover:translate-x-[-4px] transition-transform" /> <span>Back</span>
                    </button>
                    <button 
                      type="submit" 
                      disabled={!formData.consent || !formData.projectOverview || isSubmitting}
                      className="bg-[#1076A8] text-white px-20 py-8 rounded-full font-bold text-sm tracking-[0.4em] hover:brightness-110 transition-all shadow-2xl disabled:opacity-10 flex items-center justify-center space-x-4 min-w-[320px]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin" size={20} />
                          <span>Establishing link...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit proposal</span>
                          <Terminal size={20} />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RFPPage;
