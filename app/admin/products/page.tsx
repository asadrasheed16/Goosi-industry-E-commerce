'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Search, Edit2, Trash2, AlertTriangle, Eye } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/types';
import toast from 'react-hot-toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');

  const filtered = products.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = !catFilter || p.category_id === catFilter;
    return matchSearch && matchCat;
  });

  const handleDelete = (id: string) => {
    if (!confirm('Delete this product?')) return;
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success('Product deleted');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-light text-2xl text-white">Products</h1>
          <p className="text-white/40 text-sm mt-0.5">{products.length} total products</p>
        </div>
        <Link href="/admin/products/new" className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-d text-white text-sm font-semibold px-4 py-2.5 transition-colors">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="w-full bg-[#1a1a1a] border border-white/10 text-white text-sm px-4 py-2.5 pl-9 focus:outline-none focus:border-brand-red/50 placeholder:text-white/20" />
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="bg-[#1a1a1a] border border-white/10 text-white/70 text-sm px-4 py-2.5 focus:outline-none focus:border-brand-red/50 min-w-[160px]">
          <option value="">All Categories</option>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>Product</th>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>Category</th>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>Price</th>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>Stock</th>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>MOQ</th>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>Status</th>
                <th style={{color:'rgba(255,255,255,0.3)',background:'#1a1a1a',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const cat = CATEGORIES.find(c => c.id === p.category_id);
                return (
                  <tr key={p.id} style={{borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
                    <td style={{color:'rgba(255,255,255,0.8)',borderBottom:'none'}}>
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-12 bg-white/5 shrink-0 overflow-hidden">
                          <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-white/80 line-clamp-1">{p.name}</p>
                          <p className="text-[10px] text-white/30 font-mono mt-0.5">{p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{color:'rgba(255,255,255,0.4)',borderBottom:'none'}}><span className="text-xs bg-white/5 px-2 py-1">{cat?.name}</span></td>
                    <td style={{color:'rgba(255,255,255,0.8)',borderBottom:'none'}}>
                      <p className="text-xs font-semibold text-brand-red">{formatPrice(p.price)}</p>
                      {p.compare_price && <p className="text-[10px] text-white/25 line-through">{formatPrice(p.compare_price)}</p>}
                    </td>
                    <td style={{borderBottom:'none'}}>
                      <span className={`text-xs font-medium flex items-center gap-1 ${p.stock < 100 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {p.stock < 100 && <AlertTriangle className="w-3 h-3" />}
                        {p.stock}
                      </span>
                    </td>
                    <td style={{color:'rgba(255,255,255,0.4)',borderBottom:'none'}}><span className="text-xs">{p.moq} pcs</span></td>
                    <td style={{borderBottom:'none'}}>
                      <span className={`text-[10px] font-semibold px-2 py-1 ${p.active ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                        {p.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{borderBottom:'none'}}>
                      <div className="flex items-center gap-1">
                        <Link href={`/products/${p.slug}`} className="p-1.5 text-white/30 hover:text-white transition-colors"><Eye className="w-3.5 h-3.5" /></Link>
                        <Link href={`/admin/products/${p.id}/edit`} className="p-1.5 text-white/30 hover:text-brand-red transition-colors"><Edit2 className="w-3.5 h-3.5" /></Link>
                        <button onClick={() => handleDelete(p.id)} className="p-1.5 text-white/30 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-white/30 text-sm" style={{borderBottom:'none'}}>No products found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
