import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { DollarSign, ShoppingBag, Users, TrendingUp } from 'lucide-react';

export default function Overview() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, stock: 0 });

  useEffect(() => {
    const getStats = async () => {
      const { data: orders } = await supabase.from('orders').select('total_amount');
      const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
      
      const totalRevenue = orders?.reduce((sum, o) => sum + Number(o.total_amount), 0) || 0;
      
      setStats({
        revenue: totalRevenue.toLocaleString(),
        orders: orders?.length || 0,
        stock: productCount || 0
      });
    };
    getStats();
  }, []);

  return (
    <div className="space-y-12 animate-in fade-in">
      <h2 className="text-4xl font-serif uppercase">Business Intelligence</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatItem title="Today's Revenue" val={`R ${stats.revenue}`} icon={<DollarSign/>} color="text-green-400" />
        <StatItem title="Active Orders" val={stats.orders} icon={<ShoppingBag/>} color="text-[#c5a059]" />
        <StatItem title="Boutique Catalog" val={stats.stock} icon={<TrendingUp/>} color="text-blue-400" />
      </div>
    </div>
  );
}

const StatItem = ({ title, val, icon, color }) => (
  <div className="bg-[#1a2c26] border border-white/5 p-10 group hover:border-[#c5a059]/50 transition-all">
    <div className="flex justify-between items-start mb-6">
      <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-bold">{title}</span>
      <div className={`${color} opacity-50 group-hover:opacity-100 transition-opacity`}>{icon}</div>
    </div>
    <h3 className="text-5xl font-serif tracking-tighter">{val}</h3>
  </div>
);