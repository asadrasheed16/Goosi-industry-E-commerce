'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Share2, Minus, Plus, ChevronDown, ChevronRight, CheckCircle2, Truck, RotateCcw, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '@/components/products/ProductCard';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice } from '@/lib/utils';
import { Product, Category } from '@/types';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

interface Props {
  product: Product & { category?: Category };
  related: (Product & { category?: Category })[];
}

const TABS = ['Overview', 'Specifications', 'Bulk Pricing', 'Shipping & Policy'];

export function ProductDetailClient({ product, related }: Props) {
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || null);
  const [qty, setQty] = useState(product.moq);
  const [activeTab, setActiveTab] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const { addItem } = useCartStore();
  const { toggle, has } = useWishlistStore();
  const isWishlisted = has(product.id);

  const discount = product.compare_price
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  const activeTier = product.bulk_tiers.find(t => qty >= t.min_qty && (!t.max_qty || qty <= t.max_qty)) || product.bulk_tiers[0];
  const lineTotal = qty * (activeTier?.price || product.price);

  const handleAddToCart = () => {
    addItem(product, qty, selectedSize, selectedColor?.name);
    toast.success(`${qty} pcs added to cart!`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied!');
  };

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-brand-pale">
        <div className="container-wrap py-3">
          <nav className="flex items-center gap-2 text-xs text-brand-light">
            <Link href="/" className="hover:text-brand-charcoal transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/products" className="hover:text-brand-charcoal transition-colors">Products</Link>
            {product.category && (
              <>
                <ChevronRight className="w-3 h-3" />
                <Link href={`/categories/${product.category.slug}`} className="hover:text-brand-charcoal transition-colors">{product.category.name}</Link>
              </>
            )}
            <ChevronRight className="w-3 h-3" />
            <span className="text-brand-charcoal truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container-wrap py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Gallery */}
          <div className="space-y-3 lg:sticky lg:top-24">
            <div className="relative aspect-square bg-brand-sand overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div key={activeImg} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="absolute inset-0">
                  <Image src={product.images[activeImg]} alt={product.name} fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" priority />
                </motion.div>
              </AnimatePresence>
              {discount > 0 && <div className="absolute top-4 left-4 badge-dark text-xs">-{discount}%</div>}
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={cn('relative aspect-square bg-brand-sand overflow-hidden border-2 transition-colors', i === activeImg ? 'border-brand-charcoal' : 'border-transparent hover:border-brand-clay')}>
                    <Image src={img} alt="" fill className="object-cover" sizes="100px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            {product.category && (
              <Link href={`/categories/${product.category.slug}`} className="text-xs tracking-[0.15em] uppercase text-brand-red font-medium hover:text-brand-red-d transition-colors">
                {product.category.name}
              </Link>
            )}
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display font-light text-3xl lg:text-4xl text-brand-charcoal leading-tight">{product.name}</h1>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => { toggle(product.id); toast.success(isWishlisted ? 'Removed' : 'Wishlisted!'); }} className={cn('p-2 border transition-colors', isWishlisted ? 'border-red-300 text-red-500 bg-red-50' : 'border-brand-pale text-brand-mid hover:border-red-300 hover:text-red-400')}>
                  <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
                <button onClick={handleShare} className="p-2 border border-brand-pale text-brand-mid hover:border-brand-charcoal transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Rating + SKU */}
            <div className="flex items-center gap-4 text-sm text-brand-mid">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => <span key={s} className={cn('text-sm', s <= Math.round(product.rating) ? 'text-brand-red' : 'text-brand-pale')}>★</span>)}
                <span className="ml-1 font-medium text-brand-charcoal">{product.rating}</span>
                <span>({product.review_count} reviews)</span>
              </div>
              <span className="text-brand-pale">|</span>
              <span className="font-mono text-xs">SKU: {product.sku}</span>
            </div>

            {/* Price */}
            <div className="py-4 border-t border-b border-brand-pale">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-light text-brand-charcoal">{formatPrice(activeTier?.price || product.price)}</span>
                {product.compare_price && <span className="text-base text-brand-light line-through">{formatPrice(product.compare_price)}</span>}
                {discount > 0 && <span className="badge-gold">Save {discount}%</span>}
                <span className="text-xs text-brand-light">per piece</span>
              </div>
              <p className="text-xs text-brand-light mt-1">MOQ: {product.moq} pieces · Fabric: {product.fabric}</p>
              {activeTier && qty > product.moq && (
                <p className="text-xs text-brand-red mt-1 font-medium">✓ {activeTier.label} pricing applied</p>
              )}
            </div>

            {/* Color */}
            {product.colors.length > 0 && (
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold text-brand-charcoal mb-3">
                  Color: <span className="font-normal text-brand-mid">{selectedColor?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                      className={cn('w-7 h-7 rounded-full border-2 transition-all hover:scale-110', selectedColor?.name === color.name ? 'border-brand-charcoal scale-110' : 'border-brand-pale/80')}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {product.sizes.length > 0 && (
              <div>
                <p className="text-xs tracking-widest uppercase font-semibold text-brand-charcoal mb-3">Sizes Available</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn('min-w-[44px] px-3 py-2 text-xs font-semibold border transition-colors', selectedSize === size ? 'bg-brand-black text-white border-brand-black' : 'border-brand-pale text-brand-mid hover:border-brand-charcoal hover:text-brand-charcoal')}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-brand-light mt-2">* All sizes can be included in single order</p>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className="text-xs tracking-widest uppercase font-semibold text-brand-charcoal mb-3">
                Quantity <span className="text-brand-light font-normal">(min {product.moq} pcs)</span>
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-brand-pale">
                  <button onClick={() => setQty(q => Math.max(product.moq, q - 50))} className="w-10 h-10 flex items-center justify-center hover:bg-brand-sand transition-colors">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input type="number" value={qty} min={product.moq} onChange={e => setQty(Math.max(product.moq, Number(e.target.value)))} className="w-20 text-center text-sm font-semibold border-x border-brand-pale h-10 focus:outline-none" />
                  <button onClick={() => setQty(q => q + 50)} className="w-10 h-10 flex items-center justify-center hover:bg-brand-sand transition-colors">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <p className="text-xs text-brand-mid">Line Total</p>
                  <p className="font-semibold text-brand-charcoal">{formatPrice(lineTotal)}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={handleAddToCart} className="flex-1 btn-primary py-3.5 text-sm">
                Add to Cart
              </button>
              <Link href="/bulk" className="btn-outline py-3.5 px-5 text-sm">
                Get Quote
              </Link>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: CheckCircle2, label: 'Free Samples' },
                { icon: Truck, label: 'Global Shipping' },
                { icon: Award, label: 'ISO Certified' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 py-3 bg-brand-sand text-center">
                  <Icon className="w-4 h-4 text-brand-red" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-brand-slate">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16 border-t border-brand-pale">
          <div className="flex overflow-x-auto border-b border-brand-pale">
            {TABS.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)} className={cn('px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px', i === activeTab ? 'border-brand-charcoal text-brand-charcoal' : 'border-transparent text-brand-mid hover:text-brand-charcoal')}>
                {tab}
              </button>
            ))}
          </div>
          <div className="py-8">
            {activeTab === 0 && (
              <div className="max-w-2xl space-y-4">
                <p className="text-brand-slate leading-relaxed">{product.description}</p>
                <p className="text-brand-slate leading-relaxed">{product.details}</p>
                {product.care_instructions && (
                  <div className="mt-6 p-4 bg-brand-sand border-l-2 border-brand-red">
                    <p className="text-xs tracking-widest uppercase font-semibold text-brand-charcoal mb-2">Care Instructions</p>
                    <p className="text-sm text-brand-mid">{product.care_instructions}</p>
                  </div>
                )}
              </div>
            )}
            {activeTab === 1 && (
              <div className="max-w-lg">
                <table className="w-full text-sm">
                  {[
                    ['Fabric', product.fabric],
                    ['GSM', product.gsm ? `${product.gsm} GSM` : '—'],
                    ['Available Sizes', product.sizes.join(', ')],
                    ['Available Colors', product.colors.map(c => c.name).join(', ')],
                    ['MOQ', `${product.moq} pieces`],
                    ['SKU', product.sku],
                    ['Category', product.category?.name || '—'],
                    ['Lead Time', '15-25 business days'],
                    ['Sample Lead Time', '5-7 business days'],
                    ['Packing', 'As per client requirement'],
                  ].map(([key, val]) => (
                    <tr key={key as string} className="border-b border-brand-pale">
                      <td className="py-3 pr-8 text-brand-mid font-medium w-40">{key}</td>
                      <td className="py-3 text-brand-charcoal">{val}</td>
                    </tr>
                  ))}
                </table>
              </div>
            )}
            {activeTab === 2 && (
              <div className="max-w-lg space-y-4">
                <p className="text-sm text-brand-mid mb-6">Volume pricing is automatically applied based on order quantity.</p>
                <div className="border border-brand-pale overflow-hidden">
                  <table className="w-full text-sm">
                    <thead><tr className="bg-brand-charcoal text-white">
                      <th className="text-left px-5 py-3 text-xs tracking-widest uppercase font-medium">Quantity</th>
                      <th className="text-left px-5 py-3 text-xs tracking-widest uppercase font-medium">Price / Piece</th>
                      <th className="text-left px-5 py-3 text-xs tracking-widest uppercase font-medium">Savings</th>
                    </tr></thead>
                    <tbody>
                      {product.bulk_tiers.map((tier, i) => (
                        <tr key={i} className={cn('border-b border-brand-pale', qty >= tier.min_qty && (!tier.max_qty || qty <= tier.max_qty) ? 'bg-brand-red-l' : 'hover:bg-brand-cream')}>
                          <td className="px-5 py-3.5 font-medium text-brand-charcoal">{tier.label}</td>
                          <td className="px-5 py-3.5 font-semibold text-brand-charcoal">{formatPrice(tier.price)}</td>
                          <td className="px-5 py-3.5 text-brand-red text-xs">
                            {i > 0 ? `Save ${Math.round(((product.bulk_tiers[0].price - tier.price) / product.bulk_tiers[0].price) * 100)}%` : 'Base price'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-brand-light">Prices in PKR. Shipping quoted separately based on destination. Custom pricing available for 10,000+ units.</p>
              </div>
            )}
            {activeTab === 3 && (
              <div className="max-w-xl space-y-6 text-sm text-brand-slate leading-relaxed">
                <div>
                  <h4 className="font-semibold text-brand-charcoal mb-2">Shipping</h4>
                  <p>We ship worldwide via DHL, FedEx, and sea freight. Shipping costs are quoted based on destination and order weight. Standard lead time is 15-25 business days after sample approval.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-charcoal mb-2">Samples</h4>
                  <p>First samples are provided free of charge. Courier charges apply. Sample lead time is 5-7 business days.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-brand-charcoal mb-2">Returns & Quality Policy</h4>
                  <p>We maintain a 100% quality guarantee. If items don&apos;t match approved samples, we offer full replacement or credit. Our defect rate is less than 0.5%.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-brand-pale">
            <h2 className="font-display font-light text-3xl text-brand-charcoal mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
