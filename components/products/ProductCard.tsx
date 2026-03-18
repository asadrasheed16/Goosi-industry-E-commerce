'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product, Category } from '@/types';
import { formatPrice, cn } from '@/lib/utils';
import { useCartStore, useWishlistStore } from '@/store';
import toast from 'react-hot-toast';

interface Props {
  product: Product & { category?: Category };
  index?: number;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(n => (
        <span key={n} className={cn('text-xs', n <= Math.round(rating) ? 'text-brand-red' : 'text-brand-pale')}>★</span>
      ))}
    </div>
  );
}

export function ProductCard({ product, index = 0 }: Props) {
  const [imgIdx, setImgIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCartStore();
  const { toggle, has } = useWishlistStore();
  const isWishlisted = has(product.id);

  const discount = product.compare_price
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.moq, product.sizes[0], product.colors[0]?.name);
    toast.success(`${product.moq} pcs added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    toast.success(has(product.id) ? 'Removed from wishlist' : 'Added to wishlist ♥');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      onMouseEnter={() => { setHovered(true); if (product.images.length > 1) setImgIdx(1); }}
      onMouseLeave={() => { setHovered(false); setImgIdx(0); }}
      className="group"
    >
      <Link href={`/products/${product.slug}`}>
        {/* Image */}
        <div className="relative aspect-[3/4] bg-brand-sand overflow-hidden mb-3">
          <Image
            src={product.images[imgIdx] || product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
            className={cn('object-cover transition-all duration-700', hovered ? 'scale-105' : 'scale-100')}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {discount > 0 && (
              <span className="badge bg-brand-charcoal text-brand-cream text-[10px]">-{discount}%</span>
            )}
            {product.featured && (
              <span className="badge bg-brand-red text-white text-[10px]">Featured</span>
            )}
          </div>

          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={cn(
              'absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-all duration-200',
              isWishlisted
                ? 'bg-red-500 text-white opacity-100'
                : 'bg-white/80 text-brand-mid hover:bg-white hover:text-red-500 opacity-0 group-hover:opacity-100'
            )}
          >
            <Heart className="w-3.5 h-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>

          {/* Quick add */}
          <motion.div
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: hovered ? 0 : 8, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-0 left-0 right-0 p-3"
          >
            <button
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-1.5 bg-brand-charcoal text-white text-xs font-semibold py-2.5 hover:bg-brand-red transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Add {product.moq} pcs to Cart
            </button>
          </motion.div>

          {/* Image dots */}
          {product.images.length > 1 && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {product.images.slice(0, 4).map((_, i) => (
                <button
                  key={i}
                  onMouseEnter={(e) => { e.preventDefault(); setImgIdx(i); }}
                  className={cn('w-1.5 h-1.5 rounded-full transition-colors', i === imgIdx ? 'bg-white' : 'bg-white/50')}
                />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-1">
          <p className="text-[10px] tracking-[0.15em] uppercase text-brand-red font-medium">
            {product.category?.name || ''}
          </p>
          <h3 className="text-sm font-medium text-brand-charcoal leading-snug line-clamp-2 group-hover:text-brand-red transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <Stars rating={product.rating} />
            <span className="text-[10px] text-brand-light">({product.review_count})</span>
          </div>
          <div className="flex items-center justify-between pt-0.5">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold text-brand-charcoal">{formatPrice(product.price)}</span>
              {product.compare_price && (
                <span className="text-xs text-brand-light line-through">{formatPrice(product.compare_price)}</span>
              )}
            </div>
            <span className="text-[10px] text-brand-light">MOQ: {product.moq}</span>
          </div>

          {/* Color swatches */}
          {product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 pt-0.5">
              {product.colors.slice(0, 6).map(color => (
                <div
                  key={color.name}
                  title={color.name}
                  className="w-3.5 h-3.5 rounded-full border border-black/10 hover:scale-125 transition-transform cursor-pointer"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              {product.colors.length > 6 && (
                <span className="text-[10px] text-brand-light">+{product.colors.length - 6}</span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="aspect-[3/4] skeleton" />
      <div className="space-y-2">
        <div className="h-2 skeleton w-16" />
        <div className="h-4 skeleton w-full" />
        <div className="h-4 skeleton w-3/4" />
        <div className="h-3 skeleton w-24" />
      </div>
    </div>
  );
}

export default ProductCard;
