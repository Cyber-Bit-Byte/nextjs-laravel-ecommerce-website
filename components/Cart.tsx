
import React from 'react';
import { Icons } from '../constants';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, total, onRemove, onUpdateQuantity }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside 
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-slate-950 border-l border-slate-800 z-[70] shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <Icons.Cart />
              <span>Your Rig Setup</span>
              <span className="ml-2 bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-xs">
                {items.length}
              </span>
            </h2>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors">
              <Icons.X />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                <div className="p-4 rounded-full bg-slate-900">
                  <Icons.Cart />
                </div>
                <p>Your hardware cart is empty.</p>
                <button 
                  onClick={onClose}
                  className="text-indigo-500 font-bold hover:text-indigo-400 underline"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="flex space-x-4 animate-fadeIn">
                  <div className="h-20 w-20 flex-shrink-0 bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow space-y-1">
                    <div className="flex justify-between">
                      <h4 className="font-bold text-white text-sm line-clamp-1">{item.name}</h4>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-slate-500 hover:text-red-500"
                      >
                        <Icons.X />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">{item.category}</p>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center bg-slate-900 rounded-lg border border-slate-800">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2 py-1 text-slate-400 hover:text-white"
                        >
                          -
                        </button>
                        <span className="px-2 py-1 text-xs font-bold text-white w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 py-1 text-slate-400 hover:text-white"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-bold text-white mono">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-slate-800 space-y-4 bg-slate-900/50">
            <div className="flex justify-between items-center text-slate-400 text-sm">
              <span>Subtotal</span>
              <span className="text-white font-bold mono">${total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-slate-400 text-sm">
              <span>Shipping</span>
              <span className="text-emerald-500 font-bold">Free</span>
            </div>
            <div className="flex justify-between items-center text-white pt-2 border-t border-slate-800">
              <span className="font-bold">Estimated Total</span>
              <span className="text-2xl font-black mono">${total.toLocaleString()}</span>
            </div>
            <button 
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all transform active:scale-[0.98]"
              disabled={items.length === 0}
            >
              Secure Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Cart;
