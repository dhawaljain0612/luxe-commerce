
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductPageProps {
  product: Product;
  onOrderClick: () => void;
  onAddToCart: (product: Product) => void;
  onBackClick: () => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, onOrderClick, onAddToCart, onBackClick }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <button 
        onClick={onBackClick}
        className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors mb-8 group"
      >
        <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Gallery
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="relative group">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-slate-200 relative shadow-2xl">
            <div 
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
            >
              {product.images.map((img, index) => (
                <div key={index} className="w-full h-full flex-shrink-0">
                  <img 
                    src={img} 
                    alt={`${product.name} view ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur hover:bg-white text-slate-900 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur hover:bg-white text-slate-900 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
              {product.images.map((_, index) => (
                <button key={index} onClick={() => setCurrentImageIndex(index)} className={`h-1.5 rounded-full transition-all ${currentImageIndex === index ? 'w-8 bg-white' : 'w-2 bg-white/50'}`} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-28 space-y-8">
          <div>
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mt-2 mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Product Description</h3>
            <p className="text-slate-600 leading-relaxed text-lg">{product.fullDescription}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <button 
              onClick={() => onAddToCart(product)}
              className="w-full py-5 bg-white border-2 border-slate-200 hover:border-indigo-600 text-slate-900 hover:text-indigo-600 rounded-2xl font-bold text-lg transition-all flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>Add to Bag</span>
            </button>
            <button 
              onClick={onOrderClick}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 transition-all flex items-center justify-center space-x-2"
            >
              <span>Buy Now (COD)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
