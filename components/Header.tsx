
import React from 'react';

interface HeaderProps {
  onSearchChange: (query: string) => void;
  onLogoClick: () => void;
  onCartClick: () => void;
  searchQuery: string;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ onSearchChange, onLogoClick, onCartClick, searchQuery, cartCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex-shrink-0 cursor-pointer group" 
            onClick={onLogoClick}
          >
            <h1 className="text-3xl font-serif text-slate-900 group-hover:text-indigo-600 transition-colors">
              LuxeCommerce
            </h1>
          </div>
          
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-slate-100 border-none rounded-full py-3 px-6 pl-12 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none text-slate-700"
              />
              <svg 
                className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
            <button className="hover:text-indigo-600 transition-colors">Collections</button>
            <button 
              onClick={onCartClick}
              className="bg-slate-900 text-white px-5 py-2.5 rounded-full hover:bg-indigo-600 transition-all shadow-lg hover:shadow-indigo-200 flex items-center space-x-2"
            >
              <span>Bag</span>
              <span className="bg-white/20 px-2 rounded-full text-xs font-bold">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
