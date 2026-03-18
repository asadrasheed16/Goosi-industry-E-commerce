'use client';
import { useState } from 'react';
import { Mail, Phone, Globe2, ChevronDown, ChevronUp } from 'lucide-react';
import { MOCK_INQUIRIES } from '@/lib/mock-data';
import { formatDate, INQUIRY_STATUS_CONFIG } from '@/lib/utils';
import { BulkInquiry } from '@/types';
import toast from 'react-hot-toast';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<BulkInquiry[]>(MOCK_INQUIRIES);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = statusFilter === 'all' ? inquiries : inquiries.filter(i => i.status === statusFilter);

  const updateStatus = (id: string, status: BulkInquiry['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    toast.success('Status updated');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display font-light text-2xl text-white">Bulk Inquiries</h1>
        <p className="text-white/40 text-sm mt-0.5">{inquiries.length} total inquiries · {inquiries.filter(i=>i.status==='new').length} new</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all','new','contacted','quoted','closed'].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)} className={`text-xs px-3 py-1.5 border capitalize transition-colors ${statusFilter===s?'bg-brand-red border-brand-red text-white':'border-white/10 text-white/40 hover:border-brand-red/50 hover:text-white/70'}`}>{s} {s!=='all'?`(${inquiries.filter(i=>i.status===s).length})`:''}</button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(inq => {
          const cfg = INQUIRY_STATUS_CONFIG[inq.status];
          const isOpen = expanded === inq.id;
          return (
            <div key={inq.id} className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
              <button onClick={() => setExpanded(isOpen ? null : inq.id)} className="w-full flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/3 transition-colors">
                <div className="flex items-center gap-4 min-w-0">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-white/80">{inq.name}</p>
                      {inq.company && <span className="text-[10px] bg-white/5 text-white/40 px-2 py-0.5">{inq.company}</span>}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-[11px] text-white/30">
                      <span>{inq.email}</span>
                      {inq.country && <span className="flex items-center gap-1"><Globe2 className="w-3 h-3" />{inq.country}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-auto shrink-0">
                  <span className="text-xs text-white/40">{inq.product_category}</span>
                  <span className="text-sm font-semibold text-brand-red">{Number(inq.quantity).toLocaleString()} pcs</span>
                  <span className={`badge border text-[10px] ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-white/30" /> : <ChevronDown className="w-4 h-4 text-white/30" />}
                </div>
              </button>
              {isOpen && (
                <div className="border-t border-white/5 px-5 py-5 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4 text-xs text-white/50">
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-white/25 mb-2">Contact Details</p>
                      {inq.phone && <p className="flex items-center gap-2 mb-1"><Phone className="w-3 h-3" />{inq.phone}</p>}
                      <p className="flex items-center gap-2"><Mail className="w-3 h-3" />{inq.email}</p>
                    </div>
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-white/25 mb-2">Requirements</p>
                      {inq.customization && <p>Customization: <span className="text-white/60">{inq.customization}</span></p>}
                      <p>Quantity: <span className="text-brand-red font-semibold">{Number(inq.quantity).toLocaleString()} pieces</span></p>
                      <p>Category: <span className="text-white/60">{inq.product_category}</span></p>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widets uppercase text-white/25 mb-2">Message</p>
                    <p className="text-xs text-white/50 leading-relaxed bg-white/3 p-3">{inq.message}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a href={`mailto:${inq.email}`} className="flex items-center gap-1.5 text-xs bg-brand-red hover:bg-brand-red-d text-white px-4 py-2 transition-colors"><Mail className="w-3 h-3" />Reply via Email</a>
                    <div className="relative">
                      <select value={inq.status} onChange={e => updateStatus(inq.id, e.target.value as BulkInquiry['status'])} className="bg-[#111] border border-white/10 text-white/60 text-xs px-3 py-2 focus:outline-none focus:border-brand-red/50 cursor-pointer appearance-none pr-7">
                        {['new','contacted','quoted','closed'].map(s=><option key={s} value={s} className="capitalize">{s}</option>)}
                      </select>
                    </div>
                    <span className="text-[11px] text-white/25">Received: {formatDate(inq.created_at)}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length===0&&<div className="text-center py-12 text-white/30 text-sm bg-[#1a1a1a] border border-white/5">No inquiries found</div>}
      </div>
    </div>
  );
}
