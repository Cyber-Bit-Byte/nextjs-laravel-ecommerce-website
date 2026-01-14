
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import LoginView from './components/LoginView';
import Cart from './components/Cart';
import AiAssistant from './components/AiAssistant';
import Footer from './components/Footer';
import { Product, CartItem, View } from './types';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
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

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setView('details');
    window.scrollTo(0, 0);
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onSetView={(v) => { setView(v); if(v !== 'details') setSelectedProduct(null); }}
        onSearch={setSearchQuery}
      />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl animate-fadeIn">
        {view === 'home' && (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-950 p-8 md:p-20 border border-slate-800/50">
              <div className="relative z-10 max-w-2xl">
                <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-blue-400 text-xs font-bold mb-8 tracking-widest uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  <span>Innovation Partner</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500">
                  BUILD THE <br /><span className="text-blue-500">FUTURE.</span>
                </h1>
                <p className="text-lg text-slate-400 mb-10 leading-relaxed font-medium">
                  Dhaka's premier destination for high-performance hardware and enterprise software solutions. 
                  Experience technology without boundaries.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setView('products')}
                    className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20"
                  >
                    Explore Shop
                  </button>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('ai-assistant');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-slate-800/50 backdrop-blur border border-slate-700 text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-700 transition-all"
                  >
                    Tech Advice
                  </button>
                </div>
              </div>
              
              {/* Abstract decor */}
              <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px]"></div>
              <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[160px]"></div>
            </section>

            {/* Shop by Category - Quick Grid */}
            <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
               {PRODUCTS.reduce((acc: string[], p) => acc.includes(p.category) ? acc : [...acc, p.category], []).map(cat => (
                 <button 
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setView('products'); }}
                  className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/50 hover:bg-slate-800 transition-all group text-center"
                 >
                   <span className="block text-slate-300 font-bold text-sm group-hover:text-blue-400">{cat}</span>
                 </button>
               ))}
            </section>

            <ProductList 
              products={filteredProducts.slice(0, 6)} 
              onAddToCart={addToCart}
              onProductClick={openProductDetails}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              title="New Arrivals"
            />
          </div>
        )}

        {view === 'products' && (
          <ProductList 
            products={filteredProducts} 
            onAddToCart={addToCart}
            onProductClick={openProductDetails}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            title="Browse Inventory"
          />
        )}

        {view === 'details' && selectedProduct && (
          <ProductDetails 
            product={selectedProduct} 
            onAddToCart={addToCart} 
            onBack={() => setView('products')} 
          />
        )}

        {view === 'login' && (
          <LoginView onBack={() => setView('home')} />
        )}
      </main>

      <AiAssistant />
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        total={cartTotal}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      <Footer />
    </div>
  );
};

export default App;
