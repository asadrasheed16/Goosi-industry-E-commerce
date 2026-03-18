'use client';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/lib/mock-data';
import { ProductCard } from '@/components/products/ProductCard';

export default function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find(c => c.slug === slug);
  const products = PRODUCTS.filter(p => p.category_id === category?.id).map(p => ({ ...p, category }));

  if (!category) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center"><h1 className="font-display text-4xl mb-4">Category Not Found</h1>
      <Link href="/products" className="btn-primary">Browse All Products</Link></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Hero */}
      <div className="relative h-72 lg:h-96 overflow-hidden">
        <Image src={category.image} alt={category.name} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container-wrap pb-10">
            <div className="flex items-center gap-2 text-xs text-white/50 mb-3">
              <Link href="/" className="hover:text-white">Home</Link><span>/</span>
              <Link href="/products" className="hover:text-white">Products</Link><span>/</span>
              <span className="text-white">{category.name}</span>
            </div>
            <h1 className="font-display font-semibold text-white text-4xl lg:text-5xl">{category.name}</h1>
            <p className="text-white/60 mt-2">{products.length} styles available</p>
          </div>
        </div>
      </div>
      <div className="container-wrap py-12">
        <p className="text-brand-mid text-sm mb-8">{category.description}</p>
        {products.length === 0 ? (
          <div className="text-center py-20"><p className="font-display text-3xl text-brand-clay mb-4">No products yet</p><Link href="/products" className="btn-outline">Browse All</Link></div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
