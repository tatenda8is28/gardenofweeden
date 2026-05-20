import React, { useState } from 'react';
import { LayoutDashboard, ShoppingCart, Package, Truck, LogOut, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import Overview from './Overview';
import Orders from './Orders';
import Stock from './Stock';
import Drivers from './Drivers';

export default function AdminDash() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Stats', icon: <LayoutDashboard size={20}/>, component: <Overview /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart size={20}/>, component: <Orders /> },
    { id: 'stock', label: 'Stock', icon: <Package size={20}/>, component: <Stock /> },
    { id: 'drivers', label: 'Logistics', icon: <Truck size={20}/>, component: <Drivers /> },
  ];

  return (
    <div className="flex h-screen bg-[#0a0f0d] text-white overflow-hidden flex-col md:flex-row">
      
      {/* --- DESKTOP SIDEBAR (Hidden on Mobile) --- */}
      <aside className="hidden md:flex w-72 bg-[#1a2c26] border-r border-white/5 flex-col shadow-2xl">
        <div className="p-8 border-b border-white/5 bg-black/10 text-center">
          <h2 className="text-[#c5a059] font-serif text-2xl uppercase italic font-bold">Admin</h2>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 p-4 text-[10px] uppercase tracking-[0.2em] transition-all rounded-sm ${activeTab === tab.id ? 'bg-[#c5a059] text-[#1a2c26] font-bold translate-x-2' : 'text-gray-400 hover:bg-white/5'}`}
            >
              {tab.icon} {tab.id}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-white/5 space-y-2">
          <Link to="/" className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white"><ChevronLeft size={16}/> Site</Link>
          <button className="flex items-center gap-3 p-3 text-[10px] uppercase text-red-400"><LogOut size={16}/> Logout</button>
        </div>
      </aside>

      {/* --- MOBILE HEADER --- */}
      <header className="md:hidden bg-[#1a2c26] p-5 border-b border-white/5 flex justify-between items-center">
        <h2 className="text-[#c5a059] font-serif text-lg uppercase italic font-bold tracking-tighter">Admin Portal</h2>
        <Link to="/" className="text-gray-500 hover:text-white"><LogOut size={20}/></Link>
      </header>

      {/* --- MAIN CONTENT (Scrollable) --- */}
      <main className="flex-1 overflow-y-auto p-4 md:p-12 pb-32 md:pb-12">
        <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
          {tabs.find(t => t.id === activeTab).component}
        </div>
      </main>

      {/* --- MOBILE BOTTOM NAV BAR (Only visible on screens < 768px) --- */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#1a2c26] border-t border-white/10 px-2 py-3 flex justify-around items-center z-[100] backdrop-blur-lg bg-opacity-95">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === tab.id ? 'text-[#c5a059]' : 'text-gray-500'}`}
          >
            {tab.icon}
            <span className="text-[8px] uppercase tracking-widest font-bold">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}