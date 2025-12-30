
import React, { useState, useMemo } from 'react';
import { Product, View, CartItem } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductPage from './components/ProductPage';
import OrderModal from './components/OrderModal';
import CartOverlay from './components/CartOverlay';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView(View.Product);
    window.scrollTo(0, 0);
  };

  const handleLogoClick = () => {
    setCurrentView(View.Home);
    setSelectedProduct(null);
    setSearchQuery('');
  };

  const handleOrderSuccess = () => {
    setIsOrderModalOpen(false);
    setCart([]);
    setCurrentView(View.Success);
    window.scrollTo(0, 0);
  };

  const checkoutItems = selectedProduct && !isCartOpen ? [{...selectedProduct, quantity: 1}] : cart;

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onLogoClick={handleLogoClick}
        onCartClick={() => setIsCartOpen(true)}
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
      />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentView === View.Home && (
          <div>
            <div className="mb-12 text-center">
              <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">Curated Excellence</h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                Discover our hand-picked selection of premium essentials designed for the modern lifestyle.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onClick={handleProductClick} />
              ))}
            </div>
          </div>
        )}

        {currentView === View.Product && selectedProduct && (
          <ProductPage 
            product={selectedProduct} 
            onOrderClick={() => {
              setIsOrderModalOpen(true);
              setIsCartOpen(false);
            }}
            onAddToCart={addToCart}
            onBackClick={handleLogoClick}
          />
        )}

        {currentView === View.Success && (
          <div className="max-w-2xl mx-auto text-center py-20 space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-100">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-4xl font-serif text-slate-900">Thank You For Your Order!</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Your order has been placed successfully and you will receive the tracking link once it is dispatched.
            </p>
            <button 
              onClick={handleLogoClick}
              className="inline-block px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-indigo-600 transition-all shadow-xl hover:shadow-indigo-100"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-serif text-2xl mb-4">LuxeCommerce</h3>
          <p className="text-slate-500 text-sm">Experience the art of premium shopping.</p>
        </div>
      </footer>

      {isCartOpen && (
        <CartOverlay 
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateCartQuantity}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsOrderModalOpen(true);
          }}
        />
      )}

      {isOrderModalOpen && (
        <OrderModal 
          items={checkoutItems}
          onClose={() => setIsOrderModalOpen(false)}
          onSuccess={handleOrderSuccess}
        />
      )}
    </div>
  );
};

export default App;
