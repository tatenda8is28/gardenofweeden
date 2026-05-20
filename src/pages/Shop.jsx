import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [selectedWeights, setSelectedWeights] = useState({}); // Tracks weight per product
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchItems = async () => {
      const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (data) {
        setProducts(data);
        // Set default weight for all flowers to 2g
        const defaults = {};
        data.forEach(p => { if(p.category === 'Flowers') defaults[p.id] = '2g'; });
        setSelectedWeights(defaults);
      }
    };
    fetchItems();
  }, []);

  const handleWeightChange = (id, weight) => {
    setSelectedWeights(prev => ({ ...prev, [id]: weight }));
  };

  return (
    <div className="bg-[#1a2c26] min-h-screen p-8 md:p-20 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {products.map(product => {
          const isFlower = product.category === 'Flowers';
          const weight = selectedWeights[product.id];
          // Determine price: if flower, use gram price, otherwise use base price
          const displayPrice = isFlower ? (product.gram_prices?.[weight] || product.price) : product.price;

          return (
            <div key={product.id} className="bg-white/5 border border-white/10 group flex flex-col hover:border-[#c5a059]/40 transition-all">
              <Link to={`/product/${product.id}`} className="overflow-hidden h-72 bg-black/20">
                <img src={product.main_image || product.image_url} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </Link>

              <div className="p-8 space-y-4 flex-1 flex flex-col">
                <div>
                  <p className="text-[10px] text-[#c5a059] uppercase tracking-widest font-bold">{product.category}</p>
                  <h3 className="text-2xl font-serif mt-1 uppercase tracking-tighter">{product.name}</h3>
                </div>

                {/* GRAM SELECTOR (Only for Flowers) */}
                {isFlower && (
                  <div className="flex gap-2">
                    {['2g', '3g', '5g', '10g'].map(g => (
                      <button 
                        key={g}
                        onClick={() => handleWeightChange(product.id, g)}
                        className={`flex-1 py-2 text-[9px] font-bold border transition-all ${weight === g ? 'bg-[#c5a059] text-[#1a2c26] border-[#c5a059]' : 'border-white/10 text-gray-500 hover:border-white/30'}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                   <p className="text-xl font-light text-white">R {displayPrice}</p>
                </div>

                <button 
                  onClick={() => addToCart(product, isFlower ? weight : null, displayPrice)}
                  className="w-full mt-auto bg-transparent border border-[#c5a059] text-[#c5a059] py-4 font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-[#c5a059] hover:text-[#1a2c26] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={14} /> Add {isFlower ? weight : ''} to Selection
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}