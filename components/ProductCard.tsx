
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-slate-100"
      onClick={() => onClick(product)}
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full px-3 py-1 text-xs font-semibold text-slate-900">
          {product.category}
        </div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 leading-relaxed">
          {product.shortDescription}
        </p>
        <button className="w-full py-3 bg-slate-50 text-slate-700 font-medium rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all border border-slate-200 group-hover:border-indigo-600">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
