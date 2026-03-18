'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, X, ShoppingBag } from 'lucide-react';
import { useWishlistStore, useCartStore } from '@/store';
import { PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const { ids, toggle } = useWishlistStore();
  const { addItem } = useCartStore();
  const products = PRODUCTS.filter(p => ids.includes(p.id)).map(p => ({ ...p, category: CATEGORIES.find(c => c.id === p.category_id) }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-light text-2xl text-brand-charcoal">My Wishlist</h2>
        <span className="badge-sand text-xs">{products.length} items</span>
      </div>
      {products.length === 0 ? (
        <div className="bg-white border border-brand-pale text-center py-16">
          <Heart className="w-10 h-10 text-brand-pale mx-auto mb-3" strokeWidth={1} />
          <p className="text-brand-mid text-sm mb-4">Your wishlist is empty.</p>
          <Link href="/products" className="btn-primary text-sm px-6 py-2.5">Browse Products</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {products.map(p => (
            <div key={p.id} className="bg-white border border-brand-pale p-4 flex gap-4 group">
              <Link href={`/products/${p.slug}`} className="relative w-20 h-24 bg-brand-sand shrink-0 overflow-hidden">
                <Image src={p.images[0]} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="80px" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] text-brand-red font-medium uppercase tracking-wide">{p.category?.name}</p>
                    <Link href={`/products/${p.slug}`} className="text-sm font-medium text-brand-charcoal hover:text-brand-red transition-colors line-clamp-2 mt-0.5 block">{p.name}</Link>
                  </div>
                  <button onClick={() => { toggle(p.id); toast.success('Removed from wishlist'); }} className="text-brand-light hover:text-red-500 transition-colors shrink-0">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-brand-charcoal mt-2">{formatPrice(p.price)}</p>
                <button onClick={() => { addItem(p, p.moq); toast.success('Added to cart!'); }} className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-d transition-colors">
                  <ShoppingBag className="w-3 h-3" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
