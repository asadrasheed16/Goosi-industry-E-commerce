'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';
export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const router = useRouter();
  const [payMethod, setPayMethod] = useState('wire');
  const [loading, setLoading] = useState(false);
  const [addr, setAddr] = useState({ name:'', company:'', email:'', phone:'', address:'', city:'', country:'', zip:'', notes:'' });
  const set = (k:string) => (e:any) => setAddr(f=>({...f,[k]:e.target.value}));
  const total = totalPrice(); const shipping = total>=500000?0:15000;

  const placeOrder = async (e:any) => {
    e.preventDefault();
    if (!addr.name||!addr.email||!addr.address||!addr.city||!addr.country) { toast.error('Please fill all required fields'); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,2000));
    clearCart();
    router.push('/checkout/success');
  };

  if (items.length===0) return (
    <div className="min-h-screen flex items-center justify-center bg-brand-cream">
      <div className="text-center"><h2 className="font-display text-3xl mb-4">Your bag is empty</h2><Link href="/products" className="btn-primary">Browse Products</Link></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="bg-brand-charcoal py-10">
        <div className="container-wrap"><nav className="flex items-center gap-2 text-xs text-white/40 mb-4"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/cart" className="hover:text-white">Cart</Link><span>/</span><span className="text-white">Checkout</span></nav>
          <h1 className="font-display font-light text-white text-4xl">Checkout</h1></div>
      </div>
      <div className="container-wrap py-12">
        <form onSubmit={placeOrder}>
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping */}
              <div className="bg-white border border-brand-pale p-6">
                <div className="flex items-center gap-3 mb-6"><div className="w-7 h-7 bg-brand-charcoal text-white flex items-center justify-center text-xs font-bold">1</div><h2 className="font-display font-semibold text-xl text-brand-charcoal">Shipping Address</h2></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Full Name *</label><input value={addr.name} onChange={set('name')} className="input-field" placeholder="Ahmed Khan" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Company</label><input value={addr.company} onChange={set('company')} className="input-field" placeholder="Company name" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Email *</label><input type="email" value={addr.email} onChange={set('email')} className="input-field" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Phone</label><input value={addr.phone} onChange={set('phone')} className="input-field" /></div>
                  <div className="col-span-2"><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Street Address *</label><input value={addr.address} onChange={set('address')} className="input-field" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">City *</label><input value={addr.city} onChange={set('city')} className="input-field" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Country *</label><input value={addr.country} onChange={set('country')} className="input-field" /></div>
                  <div className="col-span-2"><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Order Notes</label><textarea rows={3} value={addr.notes} onChange={set('notes')} className="textarea-field" placeholder="Special instructions, delivery notes..." /></div>
                </div>
              </div>
              {/* Payment */}
              <div className="bg-white border border-brand-pale p-6">
                <div className="flex items-center gap-3 mb-6"><div className="w-7 h-7 bg-brand-charcoal text-white flex items-center justify-center text-xs font-bold">2</div><h2 className="font-display font-semibold text-xl text-brand-charcoal">Payment Method</h2></div>
                <div className="space-y-3">
                  {[['wire','Wire Transfer / Bank Transfer','Preferred for international bulk orders. We\'ll send banking details after confirmation.'],['cod','Cash on Delivery','Available for Pakistan orders only. Pay on receipt.'],['online','Online Payment','Secure payment via credit/debit card or PayPal.']].map(([val,label,desc])=>(
                    <label key={val} className={`flex gap-4 p-4 border cursor-pointer transition-colors ${payMethod===val?'border-brand-black bg-brand-cream':'border-brand-pale hover:border-brand-clay'}`}>
                      <input type="radio" name="payment" value={val} checked={payMethod===val} onChange={()=>setPayMethod(val)} className="mt-1 accent-brand-charcoal" />
                      <div><p className="text-sm font-semibold text-brand-charcoal">{label}</p><p className="text-xs text-brand-mid mt-0.5">{desc}</p></div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            {/* Summary */}
            <div>
              <div className="bg-white border border-brand-pale p-6 sticky top-20">
                <h3 className="font-display font-semibold text-xl text-brand-charcoal mb-5">Order Summary</h3>
                <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                  {items.map((item,i)=>(
                    <div key={`${item.product_id}-${i}`} className="flex gap-3">
                      <div className="relative w-14 h-16 bg-brand-sand flex-shrink-0 overflow-hidden">
                        {item.product.images[0]&&<Image src={item.product.images[0]} alt="" fill className="object-cover" sizes="56px" />}
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-charcoal text-white text-[9px] font-bold flex items-center justify-center rounded-full">{item.quantity}</span>
                      </div>
                      <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-brand-charcoal truncate">{item.product.name}</p><p className="text-xs text-brand-mid">{[item.size,item.color].filter(Boolean).join(' · ')}</p><p className="text-sm font-bold text-brand-charcoal mt-1">{formatPrice(item.product.price*item.quantity)}</p></div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 text-sm border-t border-brand-pale pt-4 mb-4">
                  <div className="flex justify-between text-brand-mid"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
                  <div className="flex justify-between text-brand-mid"><span>Shipping</span><span className={shipping===0?'text-emerald-600 font-semibold':''}>{shipping===0?'Free':formatPrice(shipping)}</span></div>
                  <div className="flex justify-between font-bold text-base text-brand-charcoal pt-2 border-t border-brand-pale"><span>Total</span><span>{formatPrice(total+shipping)}</span></div>
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-sm">
                  {loading?'Processing Order...':'Place Order →'}
                </button>
                <p className="text-center text-xs text-brand-mid mt-3">🔒 Your order is secured and encrypted</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
