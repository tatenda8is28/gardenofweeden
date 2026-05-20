import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a2c26] border-t border-white/5 py-16 px-8 md:px-20 text-white/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div className="space-y-4 text-left">
          <h4 className="text-white font-serif uppercase tracking-widest text-sm">Visit Us</h4>
          <p className="flex items-start gap-3 text-xs leading-relaxed">
            <MapPin size={16} className="text-[#c5a059] shrink-0" />
            Hillcrest Shopping Centre, 10 Judges Ave, <br /> Windsor West, Randburg, 2194
          </p>
          <p className="flex items-center gap-3 text-xs">
            <Phone size={16} className="text-[#c5a059]" /> 081 724 3226
          </p>
        </div>
        
        <div className="space-y-4 text-left">
          <h4 className="text-white font-serif uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="text-xs space-y-2 uppercase tracking-widest">
            <li><a href="/shop" className="hover:text-[#c5a059]">Shop Collection</a></li>
            <li><a href="/admin" className="hover:text-[#c5a059]">Admin Portal</a></li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-4 text-left md:text-right">
          <h4 className="text-white font-serif uppercase tracking-widest italic text-lg text-[#c5a059]">
            "Don't forget to stop and smell the flowers."
          </h4>
          <p className="text-[10px] uppercase tracking-[0.3em]">Premium Botanical Boutique • Randburg</p>
        </div>
      </div>
      
      <div className="text-center pt-16 text-[10px] uppercase tracking-widest border-t border-white/5 mt-16">
        © 2026 Garden of Weeden SA |
      </div>
    </footer>
  );
};

export default Footer;