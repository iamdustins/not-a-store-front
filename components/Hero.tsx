import React from 'react';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {}
    }
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#121212] flex items-center pt-24">
      <div className="absolute inset-0 concrete-overlay opacity-30"></div>
      
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 animate-fade-in-up">
          <span className="inline-block text-[#FF5722] text-sm font-bold uppercase tracking-[0.3em] mb-4 border-l-2 border-[#FF5722] pl-4">
            San Antonio, Texas
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-[1.1]">
            NOT A STOREFRONT. <br/>
            <span className="text-[#FF5722]">A SANCTUARY.</span>
          </h1>
          <p className="max-w-md text-lg text-[#A8A29E] font-light leading-relaxed mb-10">
            Dustin's curated collection of rare plants, unique substrates, and the gritty magic of growing things. 
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#products" 
              onClick={(e) => handleNavClick(e, 'products')}
              className="btn-stencil font-bold uppercase tracking-widest text-sm text-white"
            >
              Enter the Shoppe
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 animate-fade-in-up delay-200">
           <div className="relative border-4 border-[#222] p-2 bg-[#1a1a1a]">
              <img 
                src="https://raw.githubusercontent.com/user-attachments/assets/674488b3-3669-424a-9e12-32a22f3e8b09" 
                alt="The Magic Walnut Plant Shoppe Sign" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000"
              />
           </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-[#FF5722]">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;