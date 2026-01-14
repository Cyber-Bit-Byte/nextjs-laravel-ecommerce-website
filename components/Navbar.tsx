
import React, { useState } from 'react';
import { Icons, BRAND_INFO } from '../constants';
import { View } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSetView: (view: View) => void;
  onSearch: (q: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onSetView, onSearch }) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchValue);
    onSetView('products');
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-900">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onSetView('home')}
          >
            <div className="bg-blue-600 p-2.5 rounded-xl group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><rect width="20" height="8" x="2" y="14" rx="2"/></svg>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tighter text-white uppercase italic leading-none">Cyber<span className="text-blue-500">Bit</span>Byte</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Tech Provider</span>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 max-w-lg mx-12">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                placeholder="Find hardware, specs, or software..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-6 pr-14 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all border-slate-800 placeholder:text-slate-600"
              />
              <button type="submit" className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                <Icons.Search />
              </button>
            </form>
          </div>

          <div className="flex items-center space-x-3 md:space-x-5">
            <button 
              onClick={() => onSetView('products')}
              className="text-slate-400 hover:text-white font-bold text-xs uppercase tracking-widest transition-colors hidden sm:block"
            >
              Hardware
            </button>
            <div className="h-4 w-[1px] bg-slate-800 hidden sm:block"></div>
            <button 
              onClick={() => onSetView('login')}
              className="text-slate-400 hover:text-white transition-colors p-2"
              aria-label="Profile"
            >
              <Icons.User />
            </button>
            <button 
              onClick={onOpenCart}
              className="relative p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-slate-700 transition-all"
            >
              <Icons.Cart />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-slate-950 shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
