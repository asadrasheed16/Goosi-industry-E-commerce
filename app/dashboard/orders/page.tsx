'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { MOCK_ORDERS, PRODUCTS } from '@/lib/mock-data';
import { formatPrice, formatDate, ORDER_STATUS_CONFIG } from '@/lib/utils';

export default function OrdersPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const orders = MOCK_ORDERS;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-light text-2xl text-brand-charcoal">My Orders</h2>
        <span className="badge-sand text-xs">{orders.length} total</span>
      </div>
      {orders.length === 0 ? (
        <div className="bg-white border border-brand-pale text-center py-16">
          <Package className="w-10 h-10 text-brand-pale mx-auto mb-3" strokeWidth={1} />
          <p className="text-brand-mid text-sm mb-4">No orders yet.</p>
          <Link href="/products" className="btn-primary text-sm px-6 py-2.5">Browse Products</Link>
        </div>
      ) : (
        orders.map(order => {
          const cfg = ORDER_STATUS_CONFIG[order.status];
          const isOpen = expanded === order.id;
          return (
            <div key={order.id} className="bg-white border border-brand-pale overflow-hidden">
              <button onClick={() => setExpanded(isOpen ? null : order.id)}
                className="w-full flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-left hover:bg-brand-cream transition-colors">
                <div>
                  <p className="font-mono text-xs font-bold text-brand-charcoal">{order.id}</p>
                  <p className="text-xs text-brand-light mt-0.5">{formatDate(order.created_at)} · {order.items.length} item(s)</p>
                </div>
                <div className="flex items-center gap-4 ml-auto">
                  <span className={`badge border text-[10px] ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                  <span className="font-semibold text-brand-charcoal text-sm">{formatPrice(order.total)}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-brand-mid" /> : <ChevronDown className="w-4 h-4 text-brand-mid" />}
                </div>
              </button>
              {isOpen && (
                <div className="border-t border-brand-pale px-5 py-5 space-y-5">
                  <div className="space-y-3">
                    {order.items.map(item => {
                      const product = PRODUCTS.find(p => p.id === item.product_id);
                      return (
                        <div key={item.id} className="flex items-center gap-4">
                          <div className="relative w-14 h-16 bg-brand-sand shrink-0 overflow-hidden">
                            {product && <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="56px" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-brand-charcoal">{product?.name || item.product_id}</p>
                            <p className="text-xs text-brand-light mt-0.5">Qty: {item.quantity}{item.size ? ` · ${item.size}` : ''}{item.color ? ` · ${item.color}` : ''}</p>
                          </div>
                          <p className="text-sm font-semibold shrink-0">{formatPrice(item.price * item.quantity)}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-brand-pale text-xs text-brand-mid">
                    <div>
                      <p className="font-semibold text-brand-charcoal mb-1">Shipping to</p>
                      <p>{order.shipping_address.name}</p>
                      {order.shipping_address.company && <p>{order.shipping_address.company}</p>}
                      <p>{order.shipping_address.address}</p>
                      <p>{order.shipping_address.city}, {order.shipping_address.country}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-brand-charcoal mb-1">Payment</p>
                      <p className="capitalize">{order.payment_method.replace('_',' ')}</p>
                      <p className={`mt-1 font-medium ${order.payment_status==='paid'?'text-emerald-600':'text-amber-600'}`}>{order.payment_status==='paid'?'✓ Paid':'⏳ Pending'}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-brand-pale space-y-1 text-xs text-brand-mid">
                    <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>{order.shipping_cost===0?'Free':formatPrice(order.shipping_cost)}</span></div>
                    <div className="flex justify-between font-semibold text-brand-charcoal text-sm pt-1 border-t border-brand-pale"><span>Total</span><span>{formatPrice(order.total)}</span></div>
                  </div>
                  <Link href="/contact" className="btn-outline text-xs px-4 py-2 inline-flex">Contact Support</Link>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
