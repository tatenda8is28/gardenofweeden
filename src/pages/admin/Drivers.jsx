import React from 'react';
import { User, Phone } from 'lucide-react';

const Drivers = () => (
  <div className="animate-in fade-in space-y-8">
    <h1 className="text-4xl font-serif uppercase">Driver Logistics</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
       {[ {n: "Themba K.", a: "Northcliff", s: "Active"}, {n: "Zane P.", a: "Randburg Central", s: "Inactive"} ].map(d => (
         <div key={d.n} className="bg-white/5 border border-white/10 p-6 flex justify-between items-center">
            <div className="flex gap-4 items-center">
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center"><User size={20}/></div>
               <div>
                  <h4 className="font-bold">{d.n}</h4>
                  <p className="text-xs text-gray-500">{d.a}</p>
               </div>
            </div>
            <div className="text-right">
               <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${d.s === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'}`}>{d.s}</span>
               <div className="mt-2 text-brand-gold"><Phone size={14} className="inline mr-2" /> <span className="text-[10px]">Call</span></div>
            </div>
         </div>
       ))}
    </div>
  </div>
);

export default Drivers;