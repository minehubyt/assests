
import React from 'react';
import { Linkedin, Youtube, Instagram, ExternalLink, Twitter } from 'lucide-react';

interface FooterProps {
  onLegalClick?: () => void;
  onHomeClick?: () => void;
  onContactClick?: () => void;
  onRFPClick?: () => void;
  onOfficesClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onLegalClick, onHomeClick, onContactClick, onRFPClick, onOfficesClick }) => {
  return (
    <footer className="w-full">
      {/* Black Section: Main Links & Connect */}
      <div className="bg-black text-white py-24">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <h2 className="text-4xl font-light mb-16 tracking-tight text-gray-200">Let's connect</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 mb-24">
            {/* Column 1: Brand & Core Links */}
            <div className="space-y-6">
              <img 
                src="https://res.cloudinary.com/dtgufvwb5/image/upload/v1765436446/Vedartha_Global_Consultancy_LOGO-removebg-preview_xt90yx.png" 
                alt="Vedartha Logo" 
                className="h-12 w-auto mb-10 brightness-0 invert"
              />
              <button onClick={onHomeClick} className="block text-2xl font-light text-gray-300 hover:text-white transition-colors text-left w-full">About Vedartha</button>
              <button onClick={onContactClick} className="block text-2xl font-light text-gray-300 hover:text-white transition-colors text-left w-full">Contact us</button>
              <button onClick={onRFPClick} className="block text-2xl font-light text-gray-300 hover:text-white transition-colors text-left w-full">Submit RFP</button>
              <button onClick={onOfficesClick} className="block text-2xl font-light text-gray-300 hover:text-white transition-colors text-left w-full">View locations</button>
            </div>

            {/* Column 2: What we do */}
            <div className="space-y-6">
              <h5 className="font-bold text-lg tracking-widest text-[#86BC25]">What we do</h5>
              <ul className="space-y-4 text-gray-400 text-[14px] font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Case studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Global Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Industries</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Global Alliances</a></li>
              </ul>
            </div>

            {/* Column 3: Our thinking */}
            <div className="space-y-6">
              <h5 className="font-bold text-lg tracking-widest text-[#86BC25]">Our thinking</h5>
              <ul className="space-y-4 text-gray-400 text-[14px] font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Overview</a></li>
                <li><a href="#" className="text-white border-b border-[#86BC25] pb-1">Vedartha Insights</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Dbriefs webcasts</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vedartha University</a></li>
              </ul>
            </div>

            {/* Column 4: Careers */}
            <div className="space-y-6">
              <h5 className="font-bold text-lg tracking-widest text-[#86BC25]">Careers</h5>
              <ul className="space-y-4 text-gray-400 text-[14px] font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Careers home</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center">Job Search <ExternalLink size={14} className="ml-1" /></a></li>
                <li><a href="#" className="hover:text-white transition-colors">Experienced Pros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Students & Grads</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/10 gap-8">
            <span className="text-[10px] font-black tracking-[0.5em] text-gray-500">Global Presence</span>
            <div className="flex items-center space-x-8">
              <a href="#" className="text-gray-400 hover:text-[#86BC25] transition-colors"><Linkedin size={22} /></a>
              <a href="#" className="text-gray-400 hover:text-[#86BC25] transition-colors"><Twitter size={22} /></a>
              <a href="#" className="text-gray-400 hover:text-[#86BC25] transition-colors"><Youtube size={26} /></a>
              <a href="#" className="text-gray-400 hover:text-[#86BC25] transition-colors"><Instagram size={22} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* White Section: Legal & Governance */}
      <div className="bg-white text-black py-16">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-wrap gap-x-10 gap-y-4 text-[13px] font-bold tracking-wider mb-10">
            <button onClick={onLegalClick} className="hover:text-[#86BC25] transition-colors">Terms of Use</button>
            <button onClick={onLegalClick} className="hover:text-[#86BC25] transition-colors">Privacy Notice</button>
            <button onClick={onLegalClick} className="hover:text-[#86BC25] transition-colors">Cookie Notice</button>
            <button onClick={onLegalClick} className="hover:text-[#86BC25] transition-colors">Cookie Settings</button>
            <button onClick={onLegalClick} className="hover:text-[#86BC25] transition-colors">Legal Information</button>
          </div>

          <div className="max-w-6xl space-y-6">
            <p className="text-[12px] text-gray-500 font-medium">
              © 2026. See <button onClick={onLegalClick} className="text-black hover:text-[#86BC25] transition-colors font-bold">Terms of Use</button> for more information.
            </p>
            <p className="text-[12px] text-gray-400 leading-relaxed font-light">
              Vedartha refers to one or more of Vedartha International Limited and its global network of member firms, each of which is a legally separate and independent entity. Vedartha International Limited (also referred to as "Vedartha Global") does not provide services to clients directly. Please see <a href="#" className="text-black font-bold">www.vedartha.com/about</a> to learn more about our global network of member firms.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
