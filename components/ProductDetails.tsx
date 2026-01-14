
import React from 'react';
import { Product } from '../types';
import { Icons } from '../constants';

interface ProductDetailsProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onBack: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onAddToCart, onBack }) => {
  return (
    <div className="space-y-10 animate-fadeIn">
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors group"
      >
        <Icons.ChevronLeft />
        <span className="text-sm font-bold uppercase tracking-widest">Back to Inventory</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-slate-800">
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="aspect-square rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500 transition-colors cursor-pointer overflow-hidden opacity-50 hover:opacity-100">
                 <img src={product.imageUrl} className="w-full h-full object-cover" />
               </div>
             ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <span className="inline-block bg-blue-600/10 text-blue-400 border border-blue-600/20 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Icons.Star key={i} filled={i < Math.floor(product.rating)} />
                ))}
                <span className="text-sm font-bold text-slate-400 ml-2">({product.rating} / 5.0)</span>
              </div>
              <span className="text-slate-500 font-bold text-sm">Stock: <span className={product.stock > 0 ? 'text-emerald-500' : 'text-red-500'}>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></span>
            </div>
          </div>

          <p className="text-slate-400 text-lg mb-10 leading-relaxed font-medium">
            {product.description}
          </p>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 mb-10">
            <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Technical Specifications</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {product.specs.map(spec => (
                <li key={spec} className="flex items-center space-x-3 text-slate-300">
                  <div className="h-1.5 w-1.5 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row items-center gap-6">
            <div className="flex flex-col w-full sm:w-auto">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Total Unit Price</span>
              <span className="text-4xl font-black text-white mono">${product.price.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => onAddToCart(product)}
              className="w-full flex-grow bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all shadow-2xl shadow-blue-900/30 active:scale-95"
            >
              Secure Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
