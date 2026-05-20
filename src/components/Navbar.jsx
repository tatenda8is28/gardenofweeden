import React, { useState } from 'react';
import { Menu, ShoppingBag, X, User, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart, setIsCartOpen } = useCart();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Shop', path: '/shop' },
    { name: 'Admin Portal', path: '/admin', isSpecial: true },
  ];

  return (
    <nav className="relative bg-[#1a2c26] border-b border-white/5 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* --- MOBILE VIEW --- */}
        <div className="flex md:hidden items-center justify-between py-6">
          <button onClick={() => setIsMenuOpen(true)} className="text-white">
            <Menu size={28} />
          </button>
          
          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 border-2 border-white shadow-xl">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
          </Link>

          <button onClick={() => setIsCartOpen(true)} className="relative text-white">
            <ShoppingBag size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#c5a059] text-[#1a2c26] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* --- DESKTOP VIEW (Fixed 3-Column Grid) --- */}
        <div className="hidden md:grid grid-cols-3 items-center h-32 py-4">
          
          {/* LEFT COLUMN: Main Nav */}
          <div className="flex gap-10 text-[10px] uppercase tracking-[0.4em] font-light">
            <Link to="/" className="hover:text-[#c5a059] transition-colors border-b border-transparent hover:border-[#c5a059] pb-1">Home</Link>
            <Link to="/about" className="hover:text-[#c5a059] transition-colors border-b border-transparent hover:border-[#c5a059] pb-1">About</Link>
            <Link to="/contact" className="hover:text-[#c5a059] transition-colors border-b border-transparent hover:border-[#c5a059] pb-1">Contact</Link>
          </div>

          {/* CENTER COLUMN: The Logo */}
          <div className="flex justify-center">
            <Link to="/" className="relative z-10">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center p-3 shadow-2xl border-4 border-[#1a2c26] hover:scale-105 transition-transform">
                <img src="/logo.png" alt="Garden of Weeden" className="w-full h-full object-contain" />
              </div>
            </Link>
          </div>

          {/* RIGHT COLUMN: Commerce & Admin */}
          <div className="flex justify-end items-center gap-8 text-[10px] uppercase tracking-[0.4em]">
            <Link to="/shop" className="text-[#c5a059] font-bold border-b border-[#c5a059] pb-1 hover:text-white hover:border-white transition-all">Shop Collection</Link>
            
            <div className="flex items-center gap-6 border-l border-white/10 pl-8 ml-2">
              <Link to="/admin" title="Admin Portal" className="hover:text-[#c5a059] transition-colors">
                <User size={20} strokeWidth={1.5} />
              </Link>
              <button onClick={() => setIsCartOpen(true)} className="relative hover:text-[#c5a059] transition-colors">
                <ShoppingBag size={22} strokeWidth={1.5} />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#c5a059] text-[#1a2c26] text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* --- MOBILE SIDEBAR (Drawer) --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] md:hidden" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 h-full w-[80%] max-w-[300px] bg-[#1a2c26] z-[101] p-10 flex flex-col md:hidden border-r border-white/5"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="w-12 h-12 bg-white rounded-full p-1"><img src="/logo.png" className="w-full h-full object-contain" /></div>
                <button onClick={() => setIsMenuOpen(false)} className="text-gray-500"><X size={24} /></button>
              </div>
              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <Link key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between text-[11px] uppercase tracking-[0.4em] font-bold ${link.isSpecial ? 'text-[#c5a059] border-t border-white/5 pt-8' : 'text-white/80'}`}
                  >
                    {link.name} <ChevronRight size={14} className="opacity-20" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;