import React from 'react';
import { Product } from '../types';

interface CheckoutProps {
  items: Product[];
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const total = subtotal;

  return (
    <div className="min-h-screen pt-32 pb-24 px-8 bg-[#121212] animate-fade-in-up">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF5722] mb-12 hover:underline"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" /></svg>
              Return to Sanctuary
            </button>

            <h1 className="text-4xl font-display text-white mb-12">THE HANDOVER.</h1>
            
            <div className="space-y-12 max-w-xl">
              <div className="bg-[#1a1a1a] border border-[#333] p-8">
                 <img 
                  src="https://raw.githubusercontent.com/user-attachments/assets/75949216-562e-4b72-b7e3-1e5c02456487" 
                  alt="Dustin meeting the Robot" 
                  className="w-full h-auto mb-6 opacity-80"
                 />
                 <p className="text-sm text-[#A8A29E] italic text-center">
                   "Checking your specimens now. We'll have them boxed and stamped soon."
                 </p>
              </div>

              <div className="space-y-4">
                <input placeholder="Contact Email" className="w-full bg-transparent border-b border-[#333] py-4 text-white placeholder-[#444] outline-none focus:border-[#FF5722] transition-colors" />
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="First Name" className="w-full bg-transparent border-b border-[#333] py-4 text-white placeholder-[#444] outline-none focus:border-[#FF5722]" />
                  <input placeholder="Last Name" className="w-full bg-transparent border-b border-[#333] py-4 text-white placeholder-[#444] outline-none focus:border-[#FF5722]" />
                </div>
                <input placeholder="Shipping Address" className="w-full bg-transparent border-b border-[#333] py-4 text-white placeholder-[#444] outline-none focus:border-[#FF5722]" />
              </div>

              <button className="w-full py-6 bg-[#FF5722] text-[#121212] font-display text-lg uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50">
                Confirm Protocols — ${total}
              </button>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5">
             <div className="sticky top-32 bg-[#1a1a1a] border border-[#333] p-12">
                <h2 className="text-xl font-display text-white mb-8 border-b border-[#333] pb-4">YOUR SUPPLY BIN</h2>
                <div className="space-y-8 mb-12">
                   {items.map((item, idx) => (
                     <div key={idx} className="flex gap-4">
                        <div className="w-20 h-24 bg-[#222]">
                           <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover grayscale" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                           <div>
                              <h3 className="text-white font-display text-sm uppercase">{item.name}</h3>
                              <p className="text-[#555] text-[10px] uppercase font-bold tracking-widest mt-1">{item.category}</p>
                           </div>
                           <span className="text-[#FF5722] font-display text-sm">${item.price}</span>
                        </div>
                     </div>
                   ))}
                </div>

                <div className="border-t border-[#333] pt-6 flex justify-between items-end">
                   <span className="text-[#A8A29E] uppercase tracking-widest text-xs font-bold">Total Collection Cost</span>
                   <span className="text-4xl font-display text-white">${total}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;