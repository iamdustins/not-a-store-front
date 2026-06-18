import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick, cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen ? 'bg-[#121212]/95 py-4 border-b border-[#333]' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-8 flex items-center justify-between">
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, '');
            }}
            className="text-2xl font-display text-white z-50 relative group"
          >
            {BRAND_NAME.toUpperCase()}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF5722] transition-all group-hover:w-full"></span>
          </a>
          
          <div className="hidden md:flex items-center gap-12 text-xs font-bold tracking-[0.2em] uppercase text-[#A8A29E]">
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-[#FF5722] transition-colors">Shoppe</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#FF5722] transition-colors">Story</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#FF5722] transition-colors">Research</a>
          </div>

          <div className="flex items-center gap-6 z-50 relative">
            <button 
              onClick={onOpenCart}
              className="bg-[#222] border border-[#333] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white hover:border-[#FF5722] transition-colors"
            >
              Supply Bin ({cartCount})
            </button>
            
            <button 
              className="block md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
               ) : (
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16m-7 6h7" /></svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 bg-[#121212] z-40 flex flex-col justify-center items-center transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
      }`}>
          <div className="flex flex-col items-center space-y-12 text-3xl font-display text-white">
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-[#FF5722]">Shoppe</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#FF5722]">Story</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#FF5722]">Research</a>
          </div>
      </div>
    </>
  );
};

export default Navbar;