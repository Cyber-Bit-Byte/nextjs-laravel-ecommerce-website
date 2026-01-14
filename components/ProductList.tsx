
import React from 'react';
import { Product } from '../types';
import { CATEGORIES, Icons } from '../constants';

interface ProductListProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
  onProductClick: (p: Product) => void;
  selectedCategory: string;
  onSelectCategory: (c: string) => void;
  title?: string;
}

const ProductList: React.FC<ProductListProps> = ({ 
  products, 
  onAddToCart, 
  onProductClick, 
  selectedCategory, 
  onSelectCategory,
  title = "Inventory"
}) => {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-white mb-2">{title}</h2>
          <p className="text-slate-500 text-sm font-medium">Curated for quality and performance benchmarks.</p>
        </div>
        <div className="flex overflow-x-auto pb-2 md:pb-0 gap-3 no-scrollbar scroll-smooth">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-900/20'
                  : 'bg-slate-900 text-slate-500 hover:text-white border-slate-800 hover:border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-24 border border-dashed border-slate-800 rounded-3xl bg-slate-950/40">
          <div className="text-slate-700 mb-4 flex justify-center">
            <Icons.Search />
          </div>
          <p className="text-slate-500 font-medium">No results found in this sector.</p>
          <button 
            onClick={() => onSelectCategory('All')}
            className="mt-4 text-blue-500 text-sm font-bold hover:underline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <div 
              key={product.id}
              className="group bg-slate-900/40 border border-slate-900 rounded-3xl overflow-hidden hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300 flex flex-col relative"
            >
              <div 
                className="relative aspect-square overflow-hidden bg-slate-950 cursor-pointer"
                onClick={() => onProductClick(product)}
              >
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg text-[9px] uppercase font-black tracking-widest border border-slate-800 text-blue-400">
                    {product.category}
                  </span>
                  {product.stock < 10 && (
                    <span className="bg-red-500/10 backdrop-blur-md px-3 py-1 rounded-lg text-[9px] uppercase font-black tracking-widest border border-red-500/20 text-red-400">
                      Low Stock
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h3 
                    className="text-base font-bold text-white group-hover:text-blue-400 transition-colors cursor-pointer leading-tight"
                    onClick={() => onProductClick(product)}
                  >
                    {product.name}
                  </h3>
                </div>
                
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Icons.Star key={i} filled={i < Math.floor(product.rating)} />
                  ))}
                  <span className="text-[10px] font-black text-slate-500 ml-1">{product.rating}</span>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-800/50">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Market Price</span>
                    <span className="text-xl font-black text-white mono tracking-tighter">
                      ${product.price.toLocaleString()}
                    </span>
                  </div>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="bg-slate-800 hover:bg-blue-600 text-white p-3 rounded-2xl transition-all active:scale-90 group/btn shadow-lg hover:shadow-blue-900/20"
                    aria-label="Add to cart"
                  >
                    <Icons.Cart />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
