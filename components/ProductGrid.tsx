import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';

const categories = ['All', 'Plants', 'Substrates', 'Supplies'];

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    if (activeCategory === 'Plants') return PRODUCTS.filter(p => p.name.toLowerCase().includes('monstera') || p.name.toLowerCase().includes('philodendron') || p.name.toLowerCase().includes('caudex'));
    if (activeCategory === 'Substrates') return PRODUCTS.filter(p => p.name.toLowerCase().includes('pelet'));
    return PRODUCTS;
  }, [activeCategory]);

  return (
    <section id="products" className="py-32 px-8 md:px-16 bg-[#121212] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Visual Link Header - Image 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32">
           <div className="lg:col-span-5 order-2 lg:order-1">
              <span className="text-[#FF5722] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">The Curated Collection</span>
              <h2 className="text-6xl md:text-8xl font-display text-white mb-8">THE SHOPPE.</h2>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-sm font-bold uppercase tracking-[0.2em] pb-1 border-b-2 transition-all ${
                      activeCategory === cat ? 'border-[#FF5722] text-white' : 'border-transparent text-[#444] hover:text-[#A8A29E]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
           </div>
           <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="border border-[#222] p-4 bg-[#1a1a1a]">
                 <img 
                  src="https://raw.githubusercontent.com/user-attachments/assets/95333502-d1d7-4638-9271-e04f068579d4" 
                  alt="Curated shelf of plants" 
                  className="w-full h-auto grayscale opacity-80"
                 />
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;