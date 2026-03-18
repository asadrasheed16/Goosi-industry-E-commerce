'use client';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore();
  const total = totalPrice();
  const shipping = total >= 500000 ? 0 : 15000;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[80]" onClick={closeCart} />
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={{ x: isOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-white z-[90] flex flex-col shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-brand-pale">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-brand-charcoal" />
            <h2 className="font-display font-semibold text-xl text-brand-charcoal">Order Bag</h2>
            {totalItems() > 0 && (
              <span className="w-6 h-6 bg-brand-red text-white text-xs font-bold flex items-center justify-center rounded-full">{totalItems()}</span>
            )}
          </div>
          <button onClick={closeCart} className="p-2 text-brand-mid hover:text-brand-charcoal transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
              <div className="w-20 h-20 bg-brand-sand flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-brand-clay" />
              </div>
              <div>
                <p className="font-display text-2xl text-brand-charcoal mb-2">Your bag is empty</p>
                <p className="text-sm text-brand-mid">Add products to get started</p>
              </div>
              <button onClick={closeCart} className="btn-outline text-sm mt-2">Browse Catalog</button>
            </div>
          ) : (
            <div className="divide-y divide-brand-pale/60">
              {items.map((item, idx) => (
                <div key={`${item.product_id}-${idx}`} className="flex gap-4 px-6 py-5">
                  <div className="relative w-20 h-24 bg-brand-sand flex-shrink-0 overflow-hidden">
                    {item.product.images[0] && (
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs tracking-widest uppercase text-brand-red font-semibold mb-1">{item.product.category_id}</p>
                    <p className="text-sm font-semibold text-brand-charcoal leading-snug mb-1 line-clamp-2">{item.product.name}</p>
                    {(item.size || item.color) && (
                      <p className="text-xs text-brand-mid mb-2">{[item.size, item.color].filter(Boolean).join(' · ')}</p>
                    )}
                    <p className="text-sm font-bold text-brand-charcoal mb-3">{formatPrice(item.product.price * item.quantity)}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-brand-pale">
                        <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center text-brand-mid hover:text-brand-charcoal transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center text-brand-mid hover:text-brand-charcoal transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.product_id)} className="p-1.5 text-brand-light hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-brand-pale px-6 py-6 space-y-4 bg-brand-cream/50">
            {total < 500000 && (
              <div className="text-xs text-brand-mid bg-brand-red-l px-3 py-2 border border-brand-red/20">
                Add <span className="font-bold text-brand-red">{formatPrice(500000 - total)}</span> more for free shipping
              </div>
            )}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-brand-mid">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-brand-mid">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-emerald-600 font-semibold' : ''}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-brand-charcoal pt-2 border-t border-brand-pale">
                <span>Total</span>
                <span>{formatPrice(total + shipping)}</span>
              </div>
            </div>
            <Link href="/checkout" onClick={closeCart} className="btn-primary w-full text-sm py-3.5 mt-2">
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/cart" onClick={closeCart} className="block text-center text-xs text-brand-mid hover:text-brand-charcoal transition-colors">
              View Full Cart
            </Link>
          </div>
        )}
      </motion.div>
    </>
  );
}
