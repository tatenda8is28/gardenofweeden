import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Trash2, Loader2, Camera, Package } from 'lucide-react';

export default function Stock() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', category: 'Flowers', description: '' });
  const [gramPrices, setGramPrices] = useState({ '2g': 0, '3g': 0, '5g': 0, '10g': 0 });
  const [mainFile, setMainFile] = useState(null);

  const fetchItems = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
  };

  useEffect(() => { fetchItems(); }, []);

  const uploadAndPublish = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let mainUrl = "";
      if (mainFile) {
        const fileName = `${Date.now()}-${mainFile.name}`;
        await supabase.storage.from('product-media').upload(fileName, mainFile);
        const { data } = supabase.storage.from('product-media').getPublicUrl(fileName);
        mainUrl = data.publicUrl;
      }
      await supabase.from('products').insert([{ ...form, main_image: mainUrl, image_url: mainUrl, gram_prices: gramPrices, price: parseFloat(form.price) }]);
      alert("Selection Published!");
      setForm({ name: '', price: '', category: 'Flowers', description: '' });
      setMainFile(null);
      fetchItems();
    } catch (err) { alert(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl md:text-4xl font-serif uppercase underline decoration-[#c5a059]">Stock Control</h2>

      {/* RESPONSIVE FORM */}
      <form onSubmit={uploadAndPublish} className="bg-[#1a2c26] border border-white/10 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
        <div className="space-y-4">
          <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Product Name" className="w-full bg-white/5 border border-white/10 p-4 text-sm" required />
          <div className="flex gap-2">
            <input value={form.price} onChange={e => setForm({...form, price: e.target.value})} type="number" placeholder="Base R" className="flex-1 bg-white/5 border border-white/10 p-4 text-sm" required />
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="bg-[#1a2c26] border border-white/10 p-4 text-xs font-bold text-[#c5a059]">
               <option>Flowers</option><option>Concentrates</option><option>Edibles</option><option>Accessories</option>
            </select>
          </div>
          {form.category === 'Flowers' && (
            <div className="grid grid-cols-2 gap-2 p-3 bg-black/20 border border-white/5">
              {Object.keys(gramPrices).map(g => (
                <input key={g} type="number" placeholder={`${g} Price`} onChange={e => setGramPrices({...gramPrices, [g]: parseFloat(e.target.value)})} className="bg-transparent border border-white/10 p-2 text-[10px]" />
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4 flex flex-col justify-between">
          <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Botanical Description" className="w-full bg-white/5 border border-white/10 p-4 text-sm h-24 lg:h-32" />
          <div className="p-3 border border-dashed border-white/10 bg-white/5 flex flex-col items-center">
            <p className="text-[8px] uppercase text-gray-500 mb-2">Primary Image</p>
            <input type="file" onChange={e => setMainFile(e.target.files[0])} className="text-[10px] w-full" />
          </div>
          <button disabled={loading} type="submit" className="w-full bg-[#c5a059] text-[#1a2c26] py-5 font-bold uppercase text-[10px] tracking-widest mt-2">{loading ? <Loader2 className="animate-spin mx-auto"/> : 'Publish Item'}</button>
        </div>
      </form>

      {/* MOBILE LIST: CARDS INSTEAD OF TABLE */}
      <div className="bg-[#1a2c26] border border-white/5">
        <div className="p-5 border-b border-white/5 text-[10px] uppercase font-bold tracking-widest text-[#c5a059]">Active Boutique Stock</div>
        <div className="divide-y divide-white/5">
          {products.map(p => (
            <div key={p.id} className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <img src={p.main_image} className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-sm" />
                 <div>
                   <p className="font-serif text-lg uppercase leading-none">{p.name}</p>
                   <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">{p.category} • R{p.price}</p>
                 </div>
              </div>
              <button onClick={async () => { if(confirm("Remove?")) { await supabase.from('products').delete().eq('id', p.id); fetchItems(); } }} className="p-3 text-gray-600 hover:text-red-500"><Trash2 size={18}/></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}