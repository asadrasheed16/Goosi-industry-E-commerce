'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice, totalItems } = useCartStore();
  const total = totalPrice(); const count = totalItems(); const shipping = total >= 500000 ? 0 : 15000;

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="bg-brand-charcoal py-10">
        <div className="container-wrap"><h1 className="font-display font-light text-white text-4xl">Your Bag</h1>
          {count > 0 && <p className="text-white/40 mt-1 text-sm">{count} item{count!==1?'s':''}</p>}
        </div>
      </div>
      <div className="container-wrap py-12">
        {items.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-brand-sand flex items-center justify-center mx-auto mb-6"><ShoppingBag className="w-10 h-10 text-brand-clay" /></div>
            <h2 className="font-display text-3xl text-brand-charcoal mb-3">Your bag is empty</h2>
            <p className="text-brand-mid mb-6">Add products to get started</p>
            <Link href="/products" className="btn-primary">Browse Catalog</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-display text-2xl text-brand-charcoal">Items ({count})</h2>
                <button onClick={clearCart} className="text-sm text-brand-mid hover:text-red-600 transition-colors">Clear all</button>
              </div>
              {items.map((item, i) => (
                <div key={`${item.product_id}-${i}`} className="flex gap-5 bg-white border border-brand-pale p-5">
                  <Link href={`/products/${item.product.slug}`} className="relative w-24 h-32 bg-brand-sand flex-shrink-0 overflow-hidden">
                    {item.product.images[0] && <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="96px" />}
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs tracking-widest uppercase text-brand-red font-semibold mb-1">{item.product.fabric}</p>
                    <Link href={`/products/${item.product.slug}`}><h3 className="font-display font-semibold text-lg text-brand-charcoal hover:text-brand-red transition-colors mb-1">{item.product.name}</h3></Link>
                    {(item.size||item.color) && <p className="text-xs text-brand-mid mb-3">{[item.size,item.color].filter(Boolean).join(' · ')}</p>}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-brand-pale">
                        <button onClick={()=>updateQuantity(item.product_id,item.quantity-1)} className="w-8 h-8 flex items-center justify-center text-brand-mid hover:text-brand-charcoal"><Minus className="w-3 h-3" /></button>
                        <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                        <button onClick={()=>updateQuantity(item.product_id,item.quantity+1)} className="w-8 h-8 flex items-center justify-center text-brand-mid hover:text-brand-charcoal"><Plus className="w-3 h-3" /></button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-display font-semibold text-xl text-brand-charcoal">{formatPrice(item.product.price*item.quantity)}</span>
                        <button onClick={()=>removeItem(item.product_id)} className="p-1.5 text-brand-light hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="bg-white border border-brand-pale p-6 sticky top-20">
                <h3 className="font-display font-semibold text-xl text-brand-charcoal mb-5">Order Summary</h3>
                {total < 500000 && <div className="text-xs text-brand-mid bg-brand-red-l px-3 py-2 border border-brand-red/20 mb-4">Add <strong className="text-brand-red">{formatPrice(500000-total)}</strong> for free shipping</div>}
                <div className="space-y-3 text-sm mb-4">
                  <div className="flex justify-between text-brand-mid"><span>Subtotal ({count} items)</span><span>{formatPrice(total)}</span></div>
                  <div className="flex justify-between text-brand-mid"><span>Shipping</span><span className={shipping===0?'text-emerald-600 font-semibold':''}>{shipping===0?'Free':formatPrice(shipping)}</span></div>
                  <div className="flex justify-between font-bold text-base text-brand-charcoal pt-3 border-t border-brand-pale"><span>Total</span><span>{formatPrice(total+shipping)}</span></div>
                </div>
                <Link href="/checkout" className="btn-primary w-full py-4 text-sm">Checkout <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/products" className="block text-center text-xs text-brand-mid hover:text-brand-charcoal mt-3">Continue Shopping</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
