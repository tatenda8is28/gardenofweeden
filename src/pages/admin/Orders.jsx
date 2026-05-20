import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { MapPin, Phone, User, Package } from 'lucide-react';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (data) setOrders(data);
  };

  useEffect(() => { fetchOrders(); }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl md:text-4xl font-serif uppercase underline decoration-[#c5a059]">Delivery Feed</h2>
      <div className="grid grid-cols-1 gap-4">
        {orders.map(order => (
          <div key={order.id} className="bg-[#1a2c26] border border-white/10 p-5 md:p-8 rounded-sm">
            <div className="flex flex-col gap-6">
              
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-[#c5a059]"><User size={20}/></div>
                  <div>
                    <h3 className="font-serif text-xl uppercase leading-none">{order.customer_name}</h3>
                    <a href={`tel:${order.customer_phone}`} className="text-[10px] text-[#c5a059] flex items-center gap-1 font-bold mt-1 uppercase underline decoration-dashed"><Phone size={10}/> {order.customer_phone}</a>
                  </div>
                </div>
                <div className="text-right">
                   <p className="text-[8px] uppercase text-gray-500">Amount</p>
                   <p className="text-lg font-serif text-[#c5a059]">R{order.total_amount}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-black/40 p-4 border border-white/5">
                   <p className="text-[8px] uppercase text-gray-600 font-bold mb-1 flex items-center gap-1"><MapPin size={10}/> Location</p>
                   <p className="text-xs italic text-gray-300">{order.delivery_address}, {order.suburb}</p>
                </div>

                <div className="space-y-1">
                  {order.items?.map((item, i) => (
                    <div key={i} className="text-[10px] uppercase flex justify-between text-gray-500">
                      <span>{item.name} {item.selectedWeight ? `(${item.selectedWeight})` : ''}</span>
                      <span>x{item.qty}</span>
                    </div>
                  ))}
                </div>
              </div>

              <select 
                value={order.status} 
                onChange={async (e) => { await supabase.from('orders').update({ status: e.target.value }).eq('id', order.id); fetchOrders(); }}
                className="w-full bg-white/5 border border-[#c5a059] p-4 text-[10px] font-bold uppercase outline-none text-[#c5a059] tracking-widest text-center"
              >
                <option value="Pending">Pending</option>
                <option value="Packing">Packing</option>
                <option value="En Route">En Route</option>
                <option value="Delivered">Delivered</option>
              </select>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}