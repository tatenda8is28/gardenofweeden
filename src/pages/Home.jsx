import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [selectedWeights, setSelectedWeights] = useState({}); // Tracks gram selection per card
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFeatured = async () => {
      // Limit to 6 products for the homepage
      const { data } = await supabase.from('products').select('*').limit(6).order('created_at', { ascending: false });
      if (data) {
        setFeaturedProducts(data);
        // Set default weight for flowers to 2g
        const defaults = {};
        data.forEach(p => { if(p.category === 'Flowers') defaults[p.id] = '2g'; });
        setSelectedWeights(defaults);
      }
    };
    fetchFeatured();
  }, []);

  const handleWeightChange = (id, weight) => {
    setSelectedWeights(prev => ({ ...prev, [id]: weight }));
  };

  return (
    <div className="bg-[#1a2c26] overflow-hidden">
      
      {/* SECTION 1: THE HERO (Fixed Image) */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-20 flex flex-col md:flex-row items-center gap-16 min-h-[85vh]">
        <div className="flex-1 space-y-8 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            className="text-7xl md:text-[110px] font-serif uppercase leading-[0.85] tracking-tighter"
          >
            Cannabis For <br /> <span className="text-[#c5a059] italic">A Better Life</span>
          </motion.h1>
          <p className="text-gray-400 font-light text-lg max-w-md leading-relaxed mx-auto md:mx-0">
            We are committed to staying at the forefront of innovation and providing our customers with the best possible products.
          </p>
          <Link to="/shop" className="inline-block px-12 py-5 bg-[#c5a059] text-[#1a2c26] text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-white transition-all shadow-2xl">
            Explore Collection
          </Link>
        </div>
        <div className="flex-1 relative group">
          <div className="absolute -inset-4 border border-white/5 rounded-sm translate-x-2 translate-y-2"></div>
          <img 
            src="/assets/hero-main.jpg" 
            className="w-full h-[600px] object-cover rounded-sm border border-white/10 shadow-2xl grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" 
          />
        </div>
      </section>

      {/* SECTION 2: LIVE FEATURED PRODUCTS (Direct Purchase) */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif uppercase tracking-tight">Latest Arrivals</h2>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] mt-2 font-bold">Randburg's Finest Selection</p>
            </div>
            <Link to="/shop" className="text-[10px] uppercase tracking-widest text-gray-500 border-b border-white/10 pb-1 hover:text-[#c5a059] hover:border-[#c5a059] transition-all">View Full Catalog</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProducts.map((product) => {
              const isFlower = product.category === 'Flowers';
              const weight = selectedWeights[product.id];
              const displayPrice = isFlower ? (product.gram_prices?.[weight] || product.price) : product.price;

              return (
                <motion.div key={product.id} whileHover={{ y: -10 }} className="bg-[#1a2c26] border border-white/5 p-6 group">
                  <Link to={`/product/${product.id}`} className="block h-72 overflow-hidden mb-6 bg-black/20">
                    <img src={product.main_image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[30%] group-hover:grayscale-0" />
                  </Link>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-serif uppercase tracking-tight leading-none">{product.name}</h3>
                    
                    {/* Weight Selector inside Home Card */}
                    {isFlower && (
                      <div className="flex gap-2 border-y border-white/5 py-3">
                        {['2g', '3g', '5g', '10g'].map(g => (
                          <button 
                            key={g}
                            onClick={() => handleWeightChange(product.id, g)}
                            className={`flex-1 py-1 text-[8px] font-bold border transition-all ${weight === g ? 'bg-[#c5a059] text-[#1a2c26] border-[#c5a059]' : 'border-white/5 text-gray-600 hover:text-white'}`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    )}

                    <p className="text-[#c5a059] font-bold text-lg">R {displayPrice}</p>
                    
                    <button 
                      onClick={() => addToCart(product, isFlower ? weight : null, displayPrice)}
                      className="w-full py-4 border border-[#c5a059] text-[#c5a059] text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-[#c5a059] hover:text-[#1a2c26] transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={12} /> Add {isFlower ? weight : ''} to Selection
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: CATEGORIES (Updated High-End Visuals) */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-32 grid grid-cols-1 md:grid-cols-3 gap-8">
        <CategoryCard 
          title="Flowers" 
          img="/assets/cat-flowers.jpg" 
          link="/shop"
        />
        <CategoryCard 
          title="Concentrates" 
          img="/assets/cat-concentrates.jpg" 
          color="text-[#c5a059]"
          link="/shop"
        />
        <CategoryCard 
          title="Edibles" 
          img="/assets/cat-edibles.jpg" 
          link="/shop"
        />
      </section>

    </div>
  );
};

// Reusable Category Card
const CategoryCard = ({ title, img, color = "text-white", link }) => (
  <Link to={link} className="group relative h-[450px] overflow-hidden cursor-pointer block border border-white/5">
    <img src={img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center border border-white/5 group-hover:bg-black/30 transition-all">
       <h3 className={`text-4xl font-serif uppercase tracking-[0.2em] ${color} mb-4 transition-transform duration-700 group-hover:scale-110`}>{title}</h3>
       <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.4em] text-white/40 group-hover:text-[#c5a059] transition-colors">
          View Collection <ArrowRight size={12} />
       </div>
    </div>
  </Link>
);

export default Home;