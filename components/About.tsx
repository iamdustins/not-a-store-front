import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#1a1a1a] py-32 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#333] to-transparent"></div>
      
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Meet Dustin - Image 5 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center mb-48">
          <div className="lg:col-span-7">
             <div className="relative border-4 border-[#333] p-4 bg-[#222]">
                <img 
                  src="https://raw.githubusercontent.com/user-attachments/assets/75949216-562e-4b72-b7e3-1e5c02456487" 
                  alt="Dustin and the Robot" 
                  className="w-full h-auto"
                />
                <div className="absolute -bottom-8 left-8 bg-[#FF5722] text-[#121212] p-6 max-w-xs font-bold uppercase tracking-widest text-xs leading-relaxed">
                  "Creating an experience, not just selling plants." - Dustin
                </div>
             </div>
          </div>
          <div className="lg:col-span-5">
            <span className="text-[#FF5722] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">The One-Man Show</span>
            <h2 className="text-5xl font-display text-white mb-8">HE'S GOT YOUR BACK.</h2>
            <div className="space-y-6 text-[#A8A29E] font-light leading-relaxed">
              <p>
                My name's Dustin, the guy behind The Magic Walnut Plant Shoppe. I'm a husband, father of three, piano teacher, and plant enthusiast.
              </p>
              <p>
                I handle everything: growing, shipping, web design, and customer service. If I miss a message, it's because I'm up to my elbows in soil.
              </p>
              <p className="font-serif italic text-white text-xl border-l-2 border-[#FF5722] pl-6 py-2">
                "20+ years ago in Northern California, I discovered the magic. Now I'm bringing that dope ass plant energy to San Antonio."
              </p>
            </div>
          </div>
        </div>

        {/* Care & Protocols - Image 4 & Image 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
             <div className="bg-[#121212] border border-[#333] p-10 group">
                <img 
                  src="https://raw.githubusercontent.com/user-attachments/assets/81ed2780-e8f0-4573-be99-28c04ec47901" 
                  alt="Watering the crack" 
                  className="w-32 h-auto mb-8 grayscale group-hover:grayscale-0 transition-all"
                />
                <h3 className="text-2xl font-display text-white mb-4 uppercase">Care Protocols</h3>
                <p className="text-[#A8A29E] font-light leading-relaxed mb-6">
                  Each plant comes with its specific needs: watering, light, humidity, and medium. Generally, if you're buying here, you know what you're doing. But if you're stuck, drop me a line.
                </p>
                <a href="mailto:themagicwalnutplantshoppe@gmail.com" className="text-[#FF5722] text-xs font-bold uppercase tracking-widest hover:underline">Request Expert Advice</a>
             </div>

             <div className="bg-[#121212] border border-[#333] p-10 group">
                <img 
                  src="https://raw.githubusercontent.com/user-attachments/assets/f764a4b8-93d3-4610-858f-f179c3b879eb" 
                  alt="Shipping Crate" 
                  className="w-32 h-auto mb-8 grayscale group-hover:grayscale-0 transition-all"
                />
                <h3 className="text-2xl font-display text-white mb-4 uppercase">Sanctuary Shipping</h3>
                <div className="text-[#A8A29E] text-sm font-light space-y-4">
                  <p>● Processing: 5–10 business days (estimated window).</p>
                  <p>● Carriers: Standard and Expedited options within the continental US.</p>
                  <p>● Returns: Dry goods eligible within 30 days. No returns on perishables (plants).</p>
                </div>
             </div>
          </div>

          <div className="relative">
             <div className="border border-[#333] p-8 bg-[#121212]/50 font-serif italic text-[#A8A29E] space-y-12">
                <h3 className="font-display not-italic text-white text-3xl mb-8 border-b border-[#333] pb-4">SANCTUARY FAQS</h3>
                <div>
                  <p className="text-white mb-2 font-bold not-italic uppercase tracking-widest text-xs">Can I request a specific plant?</p>
                  <p className="text-sm">Absolutely. If you don't see it, contact us. We'll do our best to source it for you.</p>
                </div>
                <div>
                  <p className="text-white mb-2 font-bold not-italic uppercase tracking-widest text-xs">Refund Policy?</p>
                  <p className="text-sm">We stand by our quality. If your plant arrives damaged, contact us within 48 hours for a replacement or refund.</p>
                </div>
                <div>
                  <p className="text-white mb-2 font-bold not-italic uppercase tracking-widest text-xs">What is PELET?</p>
                  <p className="text-sm">Our sub-irrigation substrate (Better Than Pon). Hand-sifted excellence for Aroids.</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;