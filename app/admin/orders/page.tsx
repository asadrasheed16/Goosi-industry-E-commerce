'use client';
import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { MOCK_ORDERS } from '@/lib/mock-data';
import { formatPrice, formatDate, ORDER_STATUS_CONFIG } from '@/lib/utils';
import { Order, OrderStatus } from '@/types';
import toast from 'react-hot-toast';

const ALL_STATUSES: OrderStatus[] = ['pending','confirmed','processing','shipped','delivered','cancelled'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = orders.filter(o => {
    const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase()) || (o.profile?.name||'').toLowerCase().includes(search.toLowerCase()) || (o.profile?.email||'').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    toast.success(`Order status updated to ${status}`);
  };

  const counts = ALL_STATUSES.reduce((acc, s) => ({ ...acc, [s]: orders.filter(o => o.status === s).length }), {} as Record<string, number>);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display font-light text-2xl text-white">Orders</h1>
        <p className="text-white/40 text-sm mt-0.5">{orders.length} total orders</p>
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setStatusFilter('all')} className={`text-xs px-3 py-1.5 border transition-colors ${statusFilter==='all'?'bg-brand-red border-brand-red text-white':'border-white/10 text-white/40 hover:border-brand-red/50 hover:text-white/70'}`}>
          All ({orders.length})
        </button>
        {ALL_STATUSES.map(s => {
          const cfg = ORDER_STATUS_CONFIG[s];
          return (
            <button key={s} onClick={() => setStatusFilter(s)} className={`text-xs px-3 py-1.5 border transition-colors ${statusFilter===s?'bg-brand-red border-brand-red text-white':'border-white/10 text-white/40 hover:border-brand-red/50 hover:text-white/70'}`}>
              {cfg.label} ({counts[s]||0})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders..." className="w-full bg-[#1a1a1a] border border-white/10 text-white/80 text-sm px-4 py-2.5 pl-9 focus:outline-none focus:border-brand-red/50 placeholder:text-white/20" />
      </div>

      {/* Table */}
      <div className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
                {['Order ID','Customer','Items','Total','Status','Payment','Date','Update'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-[10px] tracking-[0.1em] uppercase font-semibold" style={{color:'rgba(255,255,255,0.25)',background:'#1a1a1a'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const cfg = ORDER_STATUS_CONFIG[order.status];
                return (
                  <tr key={order.id} style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}} className="hover:bg-white/2 transition-colors">
                    <td className="px-5 py-4"><span className="font-mono text-xs text-white/70 font-medium">{order.id}</span></td>
                    <td className="px-5 py-4">
                      <p className="text-xs text-white/70 font-medium">{order.profile?.name||'Guest'}</p>
                      <p className="text-[10px] text-white/30">{order.profile?.company||order.profile?.email}</p>
                    </td>
                    <td className="px-5 py-4"><span className="text-xs text-white/50">{order.items.length}</span></td>
                    <td className="px-5 py-4"><span className="text-xs font-semibold text-brand-red">{formatPrice(order.total)}</span></td>
                    <td className="px-5 py-4"><span className={`badge border text-[10px] ${cfg.bg} ${cfg.color}`}>{cfg.label}</span></td>
                    <td className="px-5 py-4"><span className={`text-[10px] font-medium ${order.payment_status==='paid'?'text-emerald-400':'text-amber-400'}`}>{order.payment_status}</span></td>
                    <td className="px-5 py-4"><span className="text-xs text-white/30">{formatDate(order.created_at)}</span></td>
                    <td className="px-5 py-4">
                      <div className="relative">
                        <select value={order.status} onChange={e => updateStatus(order.id, e.target.value as OrderStatus)}
                          className="bg-[#111] border border-white/10 text-white/60 text-xs px-3 py-1.5 pr-7 focus:outline-none focus:border-brand-red/50 cursor-pointer appearance-none">
                          {ALL_STATUSES.map(s => <option key={s} value={s}>{ORDER_STATUS_CONFIG[s].label}</option>)}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30 pointer-events-none" />
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length===0&&<tr><td colSpan={8} className="text-center py-10 text-white/30 text-sm">No orders found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
