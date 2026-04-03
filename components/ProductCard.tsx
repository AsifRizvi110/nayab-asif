
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
            {product.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
          <button className="bg-white text-slate-900 px-6 py-3 rounded-full font-medium text-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all">
            Quick View
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold group-hover:text-indigo-600 transition-colors truncate">
          {product.name}
        </h3>
        <p className="text-sm text-slate-500 mt-1 line-clamp-1">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-indigo-600">
            ${product.price.toFixed(2)}
          </span>
          <button 
            className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-indigo-600 hover:text-white transition-all"
            onClick={(e) => { e.stopPropagation(); onClick(product); }}
          >
            <i className="fas fa-shopping-cart text-sm"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
