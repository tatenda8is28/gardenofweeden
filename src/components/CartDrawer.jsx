import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, ShoppingBag, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

export default function CartDrawer() {
  const { cart, removeFromCart, totalAmount, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Form State
  const [formData, setForm] = useState({ name: '', phone: '', address: '', suburb: 'Northcliff' });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('orders').insert([{
        customer_name: formData.name,
        customer_phone: formData.phone,
        delivery_address: formData.address,
        suburb: formData.suburb,
        total_amount: totalAmount,
        items: cart, // Stores the array of products/grams
        status: 'Pending'
      }]);

      if (error) throw error;

      setOrderComplete(true);
      setTimeout(() => {
        clearCart();
        setIsCartOpen(false);
        setOrderComplete(false);
        setIsCheckingOut(false);
      }, 3000);

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
            onClick={() => !loading && setIsCartOpen(false)} className="fixed inset-0 bg-black/80 z-[100] backdrop-blur-md" />
          
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#1a2c26] z-[101] shadow-2xl p-10 flex flex-col border-l border-white/5 text-white"
          >
            {orderComplete ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle size={60} className="text-[#c5a059] animate-bounce" />
                <h2 className="text-3xl font-serif uppercase">Order Received</h2>
                <p className="text-gray-400 text-sm italic">Our garden is preparing your selection. <br/> Dispatching to {formData.suburb} shortly.</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
                  <div className="flex items-center gap-4">
                    {isCheckingOut && <button onClick={() => setIsCheckingOut(false)} className="text-gray-500 hover:text-white"><ArrowLeft size={20}/></button>}
                    <h2 className="text-2xl font-serif uppercase tracking-tighter italic">
                      {isCheckingOut ? 'Delivery Info' : 'Selection'}
                    </h2>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
                </div>

                {!isCheckingOut ? (
                  <>
                    <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                      {cart.length === 0 ? (
                        <p className="text-center py-20 text-gray-600 italic">Selection is empty.</p>
                      ) : (
                        cart.map(item => (
                          <div key={item.cartKey} className="flex gap-4 border-b border-white/5 pb-4">
                            <img src={item.main_image} className="w-16 h-16 object-cover rounded-sm border border-white/10" />
                            <div className="flex-1">
                              <h4 className="text-[10px] font-bold uppercase tracking-widest">{item.name}</h4>
                              <p className="text-[10px] text-[#c5a059] mt-1">{item.selectedWeight || 'Standard'}</p>
                              <p className="text-xs text-gray-500 mt-1 italic">R {item.price} × {item.qty}</p>
                            </div>
                            <button onClick={() => removeFromCart(item.cartKey)} className="text-gray-700 hover:text-red-500"><Trash2 size={16}/></button>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="pt-8 space-y-6">
                      <div className="flex justify-between items-end"><span className="text-[10px] uppercase text-gray-500 font-bold">Total</span><span className="text-3xl font-serif text-[#c5a059]">R {totalAmount}</span></div>
                      <button disabled={cart.length === 0} onClick={() => setIsCheckingOut(true)} className="w-full bg-[#c5a059] text-[#1a2c26] py-5 font-bold uppercase text-[10px] tracking-[0.4em] hover:bg-white transition-all disabled:opacity-20">Checkout Selection</button>
                    </div>
                  </>
                ) : (
                  <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col gap-6">
                    <input required value={formData.name} onChange={e => setForm({...formData, name: e.target.value})} placeholder="Full Name" className="bg-white/5 border border-white/10 p-4 text-sm outline-none focus:border-[#c5a059]" />
                    <input required value={formData.phone} onChange={e => setForm({...formData, phone: e.target.value})} placeholder="WhatsApp / Phone Number" className="bg-white/5 border border-white/10 p-4 text-sm outline-none focus:border-[#c5a059]" />
                    <textarea required value={formData.address} onChange={e => setForm({...formData, address: e.target.value})} placeholder="Randburg Delivery Address (House No, Street, Complex)" className="bg-white/5 border border-white/10 p-4 text-sm outline-none h-32" />
                    <select value={formData.suburb} onChange={e => setForm({...formData, suburb: e.target.value})} className="bg-[#1a2c26] border border-white/10 p-4 text-[10px] font-bold uppercase tracking-widest text-[#c5a059]">
                      <option>Northcliff</option><option>Ferndale</option><option>Linden</option><option>Blairgowrie</option><option>Greenside</option>
                    </select>
                    <div className="mt-auto pt-6 border-t border-white/5">
                      <button disabled={loading} type="submit" className="w-full bg-[#c5a059] text-[#1a2c26] py-5 font-bold uppercase text-[10px] tracking-[0.4em] flex items-center justify-center gap-3">
                        {loading ? <Loader2 className="animate-spin" /> : 'Confirm Delivery'}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}