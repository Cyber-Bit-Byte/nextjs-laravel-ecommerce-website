
import React from 'react';
import { Icons, BRAND_INFO } from '../constants';

interface LoginViewProps {
  onBack: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-md mx-auto py-20 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 shadow-2xl">
        <div className="text-center mb-10">
          <div className="inline-flex bg-blue-600 p-4 rounded-2xl mb-6 shadow-xl shadow-blue-900/20">
             <Icons.User />
          </div>
          <h2 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tighter">Welcome Back</h2>
          <p className="text-slate-500 text-sm font-medium">Access your global {BRAND_INFO.name} account.</p>
        </div>

        <form className="space-y-6" onSubmit={e => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-slate-500 ml-1">Corporate Email</label>
            <input 
              type="email" 
              placeholder="user@cyberbitbyte.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-slate-500 ml-1">Encrypted Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
          <div className="flex items-center justify-between text-xs font-bold px-1">
            <label className="flex items-center space-x-2 text-slate-500 cursor-pointer">
              <input type="checkbox" className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0" />
              <span>Remember Device</span>
            </label>
            <a href="#" className="text-blue-500 hover:text-blue-400">Recovery</a>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest py-5 rounded-2xl transition-all shadow-xl shadow-blue-900/20 active:scale-95">
            Initialize Session
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center space-y-4">
          <p className="text-slate-500 text-xs font-medium">New member of the network?</p>
          <button className="text-white text-sm font-black uppercase tracking-widest hover:text-blue-500 transition-colors">Create Secure Identity</button>
        </div>
      </div>
      
      <button 
        onClick={onBack}
        className="mt-8 mx-auto flex items-center space-x-2 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
      >
        <Icons.ChevronLeft />
        <span>Return to Main Terminal</span>
      </button>
    </div>
  );
};

export default LoginView;
