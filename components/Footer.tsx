
import React from 'react';
import { BRAND_INFO, Icons } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
             <div className="flex items-center space-x-3 mb-8">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><rect width="20" height="8" x="2" y="14" rx="2"/></svg>
                </div>
                <span className="text-xl font-black tracking-tighter text-white uppercase italic leading-none">{BRAND_INFO.name}</span>
            </div>
            <p className="text-slate-500 text-sm font-medium max-w-sm mb-8 leading-relaxed">
              {BRAND_INFO.tagline} Delivering innovative software solutions and high-end IT services in Dhaka.
            </p>
            <div className="flex space-x-3">
               <a href={BRAND_INFO.social.facebook} target="_blank" className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 transition-all text-slate-500 cursor-pointer">
                 <Icons.Facebook />
               </a>
               <a href={BRAND_INFO.social.youtube} target="_blank" className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition-all text-slate-500 cursor-pointer">
                 <Icons.Youtube />
               </a>
               <a href={BRAND_INFO.social.linkedin} target="_blank" className="h-10 w-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-blue-400 hover:text-blue-400 transition-all text-slate-500 cursor-pointer">
                 <Icons.Linkedin />
               </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Ecosystem</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Compute (Laptops)</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Core Components</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Peripherals</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Data Storage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Solutions</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Software Development</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">IT Infrastructure</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Tech Consulting</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Global Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Connect</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li className="flex items-start space-x-3">
                <span className="text-blue-500 mt-1">•</span>
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-blue-500 mt-1">•</span>
                <span>{BRAND_INFO.phone}</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-blue-500 mt-1">•</span>
                <span>{BRAND_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-700 text-[10px] font-black uppercase tracking-widest">
            &copy; 2024 {BRAND_INFO.name}. All systems operational.
          </p>
          <div className="flex items-center space-x-6 text-[10px] font-black uppercase tracking-widest text-slate-700">
            <span className="flex items-center"><div className="h-1.5 w-1.5 bg-emerald-500 rounded-full mr-2"></div> Gemini 3 Online</span>
            <div className="h-3 w-[1px] bg-slate-800"></div>
            <span>v2.0.4-production</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
