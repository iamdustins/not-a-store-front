import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart?: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  return (
    <div className="pt-32 min-h-screen bg-[#121212] animate-fade-in-up">
      <div className="max-w-[1400px] mx-auto px-8 pb-24">
        
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-[#FF5722] mb-12 hover:underline"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
          Back to Sanctuary
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          
          {/* Product Image */}
          <div className="relative">
            <div className="border-4 border-[#222] p-2 bg-[#1a1a1a]">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute top-4 right-4 bg-[#FF5722] text-[#121212] px-4 py-2 font-bold uppercase tracking-widest text-[10px]">
              Available Specimen
            </div>
          </div>

          {/* Details & Direct Purchase */}
          <div className="flex flex-col justify-center">
             <span className="text-[#FF5722] font-bold tracking-[0.4em] uppercase text-xs mb-4">{product.category}</span>
             <h1 className="text-5xl md:text-7xl font-display text-white mb-6">{product.name}</h1>
             <div className="flex items-baseline gap-4 mb-12">
                <span className="text-4xl font-display text-white">${product.price}</span>
                <span className="text-[#555] text-sm font-bold uppercase tracking-widest">+ Free Shipping on Substrates</span>
             </div>
             
             <p className="text-[#A8A29E] leading-relaxed text-lg font-light mb-12 border-l border-[#333] pl-8 py-2">
               {product.longDescription || product.description}
             </p>

             <div className="space-y-6">
               {/* Direct Checkout Button */}
               <a 
                 href={product.paymentLink || '#'} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="block w-full text-center py-6 bg-[#FF5722] text-[#121212] font-display text-xl uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(255,87,34,0.2)]"
               >
                 Begin Purchase Protocol
               </a>

               {/* Credibility Button */}
               <a 
                 href={product.externalReviewUrl || '#'} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="block w-full text-center py-4 border border-[#333] text-[#A8A29E] font-bold text-xs uppercase tracking-[0.3em] hover:text-white hover:border-white transition-all"
               >
                 Verify on Etsy (Read Reviews)
               </a>

               <div className="pt-12 grid grid-cols-2 gap-8 border-t border-[#222]">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-[#FF5722] rounded-full shadow-[0_0_5px_#FF5722]"></div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#A8A29E]">{feature}</span>
                    </div>
                  ))}
               </div>
             </div>
          </div>
        </div>

        {/* Brand Lore Illustration Handover */}
        <div className="mt-48 bg-[#1a1a1a] border border-[#222] p-12 flex flex-col md:flex-row items-center gap-12">
            <img 
              src="https://raw.githubusercontent.com/user-attachments/assets/75949216-562e-4b72-b7e3-1e5c02456487" 
              alt="Handover lore" 
              className="w-full max-w-sm grayscale opacity-50"
            />
            <div className="max-w-xl">
               <h4 className="text-2xl font-display text-white mb-4 uppercase italic">"You aren't just buying a plant."</h4>
               <p className="text-[#A8A29E] font-light leading-relaxed">
                 Every purchase is a direct interaction with the grower. Dustin hand-sifts every bag of PELET and inspects every leaf. When you click that protocol button, we get to work in San Antonio.
               </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;