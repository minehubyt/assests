
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Phone, Mail, MapPin, ChevronRight, Clock, Shield, ArrowRight, Calendar, User, CheckCircle2, X } from 'lucide-react';
import { OFFICES } from '../constants';
import { ref, push, set } from 'firebase/database';
import { db } from '../services/firebase';
import { sendResendMail, resendTemplates } from '../services/resend';
import ClockPicker from '../components/ClockPicker';
import DatePicker from '../components/DatePicker';

interface OfficeDetailPageProps {
  officeId: string | null;
  onBack: () => void;
}

const OfficeDetailPage: React.FC<OfficeDetailPageProps> = ({ officeId, onBack }) => {
  const [view, setView] = useState<'details' | 'pre-register'>('details');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showClock, setShowClock] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  
  const office = OFFICES.find(o => o.id === officeId) || OFFICES[0];

  const handlePreRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const visitRef = push(ref(db, 'visits'));
      const payload = {
        officeCity: office.city,
        officeId: office.id,
        visitorName,
        visitorEmail,
        visitDate: selectedDate,
        visitTime: selectedTime,
        created_at: Date.now()
      };
      
      await set(visitRef, payload);

      if (visitorEmail) {
        await sendResendMail(
          visitorEmail,
          `Confirmation: Visit to Vedartha ${office.city}`,
          resendTemplates.visitClient(payload)
        );
      }

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setView('details');
      }, 3000);
    } catch (err) {
      console.error("[Visit Registry] Sync Error:", err);
      alert("System sync error. Please try again.");
    }
  };

  const formatDateDisplay = (dateStr: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white min-h-screen pt-[clamp(100px,15vh,140px)] pb-20">
      <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
        <button onClick={onBack} className="flex items-center space-x-2 text-[#86BC25] font-bold tracking-widest text-[10px] mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
          <span>Back to directory</span>
        </button>

        <AnimatePresence mode="wait">
          {view === 'pre-register' ? (
            <motion.div key="reg" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-white shadow-[0_10px_50px_rgba(0,0,0,0.05)] rounded-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
              <div className="lg:w-[40%] bg-black relative p-12 lg:p-16 flex flex-col justify-end min-h-[400px]">
                <div className="absolute inset-0 z-0">
                  <img src={office.imageUrl} alt={office.city} className="w-full h-full object-cover opacity-30 grayscale" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                </div>
                <div className="relative z-10">
                  <span className="text-[#86BC25] font-bold tracking-[0.3em] text-[10px] mb-4 block">Pre-registry</span>
                  <h2 className="text-white text-4xl lg:text-6xl font-light tracking-tighter mb-8"><span className="font-bold">Visit</span> <br /> {office.city}</h2>
                  <p className="text-gray-400 text-lg font-light leading-relaxed">Secure your appointment at our regional headquarters.</p>
                </div>
              </div>

              <div className="lg:w-[60%] p-12 lg:p-20 relative">
                {isSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-20 h-20 bg-[#86BC25] rounded-full flex items-center justify-center mb-8"><CheckCircle2 size={40} className="text-black" /></div>
                    <h3 className="text-3xl font-light mb-4 tracking-tighter"><span className="font-bold">Registration</span> confirmed</h3>
                    <p className="text-gray-500 font-light">Your visit has been logged and a confirmation email sent.</p>
                  </div>
                ) : (
                  <form onSubmit={handlePreRegisterSubmit} className="space-y-10">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold tracking-widest text-gray-400">Visitor name</label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                            <input required type="text" value={visitorName} onChange={e => setVisitorName(e.target.value)} placeholder="Full Name" className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-6 outline-none focus:border-[#86BC25]" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold tracking-widest text-gray-400">Visitor email</label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                            <input required type="email" value={visitorEmail} onChange={e => setVisitorEmail(e.target.value)} placeholder="For confirmation" className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 pl-12 pr-6 outline-none focus:border-[#86BC25]" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                       <button type="button" onClick={() => setView('details')} className="px-10 py-5 rounded-full font-bold text-[10px] tracking-widest border border-gray-100">Cancel</button>
                       <button type="submit" className="flex-1 bg-black text-white py-5 rounded-full font-bold text-[10px] tracking-widest hover:bg-[#86BC25] hover:text-black transition-all shadow-xl">Complete pre-registration</button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div key="detail" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col lg:flex-row gap-20">
              <div className="lg:w-1/2">
                <div className="mb-16">
                  <span className="text-[#86BC25] font-bold tracking-[0.3em] text-[10px] mb-8 block">{office.partnerTitle}</span>
                  <h1 className="text-[clamp(2.5rem,8vw,5.5rem)] font-light leading-none tracking-tighter mb-24"><span className="font-bold">{office.city}</span> <br /> operations</h1>
                  <div className="space-y-16">
                    <div className="flex items-start space-x-8"><div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0"><MapPin size={24} className="text-[#86BC25]" /></div><div className="space-y-2"><h4 className="text-2xl font-light tracking-tight"><span className="font-bold">Office</span> address</h4><p className="text-gray-500 font-light leading-relaxed max-w-sm">{office.address}</p></div></div>
                  </div>
                </div>
                <div className="bg-black text-white p-12 lg:p-16 rounded-3xl relative overflow-hidden group">
                  <div className="relative z-10"><Shield size={24} className="text-[#86BC25] mb-10" /><h3 className="text-3xl font-light tracking-tighter mb-6"><span className="font-bold">On-site</span> security</h3><p className="text-gray-400 font-light leading-relaxed mb-10 max-w-md">Access protocols for high-security environments.</p><button onClick={() => setView('pre-register')} className="flex items-center space-x-3 text-[#86BC25] font-bold tracking-widest text-[10px] group/btn"><span>Pre-register visit</span><ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" /></button></div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OfficeDetailPage;
