import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group cursor-pointer" onClick={() => onClick(product)}>
      <div className="relative aspect-[4/5] bg-[#1a1a1a] border border-[#333] overflow-hidden transition-all group-hover:border-[#FF5722]">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
        />
        
        <div className="absolute inset-x-0 bottom-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black to-transparent">
            <span className="inline-block bg-[#FF5722] text-[#121212] px-4 py-2 text-[10px] font-bold uppercase tracking-widest">
                Examine Specimen
            </span>
        </div>
      </div>
      
      <div className="mt-8 flex justify-between items-start">
        <div>
          <h3 className="text-2xl font-display text-white mb-2">{product.name}</h3>
          <p className="text-xs font-bold tracking-widest text-[#555] uppercase">{product.tagline}</p>
        </div>
        <span className="text-xl font-display text-[#FF5722]">${product.price}</span>
      </div>
    </div>
  );
};

export default ProductCard;