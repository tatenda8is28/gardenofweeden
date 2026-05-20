import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ChevronLeft } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedGram, setSelectedGram] = useState('2g');

  useEffect(() => {
    supabase.from('products').select('*').eq('id', id).single().then(({ data }) => {
      if (data) setProduct(data);
    });
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="min-h-screen bg-[#1a2c26] flex items-center justify-center italic">Deep in the garden...</div>;

  // Use gram_prices for Flowers, else use standard price
  const currentPrice = product.category === 'Flowers' 
    ? (product.gram_prices?.[selectedGram] || product.price) 
    : product.price;

  return (
    <div className="min-h-screen bg-[#1a2c26] p-8 md:p-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="flex-1">
          <img src={product.main_image || product.image_url} className="w-full h-[600px] object-cover border border-white/5 shadow-2xl" />
        </div>

        <div className="flex-1 space-y-12">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-[#c5a059] font-bold">{product.category}</span>
            <h1 className="text-6xl md:text-8xl font-serif uppercase tracking-tighter leading-none mt-4">{product.name}</h1>
          </div>
          
          {product.category === 'Flowers' && (
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Selection Weight</p>
              <div className="flex gap-3">
                {['2g', '3g', '5g', '10g'].map(g => (
                  <button 
                    key={g} 
                    onClick={() => setSelectedGram(g)} 
                    className={`px-8 py-3 border text-[10px] font-bold uppercase transition-all ${selectedGram === g ? 'border-[#c5a059] text-[#c5a059] bg-[#c5a059]/10 shadow-[0_0_15px_rgba(197,160,89,0.2)]' : 'border-white/10 text-gray-500 hover:border-white/50'}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <p className="text-4xl font-light text-[#c5a059]">R {currentPrice}</p>
            <div className="border-t border-white/5 pt-6">
               <h4 className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Botanical Description</h4>
               <p className="text-gray-400 font-light leading-relaxed italic text-lg">{product.description}</p>
            </div>
          </div>

          <button 
            onClick={() => addToCart({...product, price: currentPrice, selectedGram})} 
            className="w-full bg-[#c5a059] text-[#1a2c26] py-6 font-bold uppercase tracking-[0.4em] text-xs hover:bg-white transition-all shadow-xl flex items-center justify-center gap-4"
          >
            <ShoppingBag size={20} /> Add {product.category === 'Flowers' ? selectedGram : 'to Selection'}
          </button>
        </div>
      </div>
    </div>
  );
}