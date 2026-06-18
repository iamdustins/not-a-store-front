import React from 'react';
import { BRAND_NAME } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer className="bg-[#121212] pt-48 pb-16 px-8 border-t border-[#222]">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Giant Plant Mission Illustration */}
        <div className="mb-48 border-4 border-[#1a1a1a] overflow-hidden grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
           <img 
            src="https://raw.githubusercontent.com/user-attachments/assets/e651239c-5028-44d4-b778-0820ec593021" 
            alt="The Giant Monstera Mission" 
            className="w-full h-auto"
           />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <h4 className="text-4xl font-display text-white mb-8">THE MAGIC WALNUT</h4>
            <p className="text-[#A8A29E] font-light leading-relaxed max-w-sm mb-12">
              Whatever it is, we just made it BETTER. A sanctuary for rare plants, unique substrates, and those who seek the extraordinary.
            </p>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-14 h-14 border border-[#333] flex items-center justify-center text-white hover:border-[#FF5722] hover:text-[#FF5722] transition-colors">IG</a>
              <a href="#" className="w-14 h-14 border border-[#333] flex items-center justify-center text-white hover:border-[#FF5722] hover:text-[#FF5722] transition-colors">FB</a>
            </div>
            {/* Marketplace Credibility Badges */}
            <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
               <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 border border-[#333] text-white">Etsy Top Seller</span>
               <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 border border-[#333] text-white">100% eBay Feedback</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-8">Navigation</h4>
            <ul className="space-y-4 text-[#A8A29E] text-sm uppercase font-bold tracking-widest">
              <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#FF5722]">Enter the Shoppe</a></li>
              <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#FF5722]">Sanctuary Protocols</a></li>
              <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#FF5722]">Meet Dustin</a></li>
              <li><a href="https://www.etsy.com/shop/TheMagicWalnut/reviews" target="_blank" className="hover:text-[#FF5722]">Verify Reviews</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-8">Sanctuary HQ</h4>
            <div className="space-y-4 text-sm text-[#555] font-bold tracking-widest uppercase">
              <p>12307 Potranco Rd, Suite 207 #1048</p>
              <p>San Antonio, TX 78251</p>
              <p className="text-[#FF5722]">themagicwalnutplantshoppe@gmail.com</p>
              
              {/* Internal Researcher Link */}
              <div className="pt-8">
                <a 
                  href="#researcher" 
                  onClick={(e) => onLinkClick(e, 'researcher')}
                  className="inline-block border border-dashed border-[#333] px-3 py-1 text-[8px] hover:border-[#FF5722] hover:text-[#FF5722] transition-all"
                >
                  Researcher Login (Internal)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-[#1a1a1a] flex flex-col md:flex-row justify-between items-center gap-8">
           <p className="text-[10px] uppercase font-bold tracking-[0.5em] text-[#333]">
             © 2025 THE MAGIC WALNUT PLANT SHOPPE
           </p>
           <p className="text-[10px] uppercase font-bold tracking-[0.5em] text-[#FF5722]">
             NOT A STOREFRONT. A SANCTUARY.
           </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;