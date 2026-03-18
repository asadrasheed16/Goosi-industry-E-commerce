'use client';
import { useState, useMemo } from 'react';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { ProductCard, ProductCardSkeleton } from '@/components/products/ProductCard';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ProductsContent() {
  const searchParams = useSearchParams();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: 'newest',
    minPrice: '',
    maxPrice: '',
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...PRODUCTS];
    if (filters.search) result = result.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()) || p.description.toLowerCase().includes(filters.search.toLowerCase()) || p.fabric.toLowerCase().includes(filters.search.toLowerCase()));
    if (filters.category) result = result.filter(p => p.category_id === filters.category);
    if (filters.minPrice) result = result.filter(p => p.price >= Number(filters.minPrice));
    if (filters.maxPrice) result = result.filter(p => p.price <= Number(filters.maxPrice));
    switch (filters.sort) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      case 'popular': return result.sort((a, b) => b.review_count - a.review_count);
      default: return result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }
  }, [filters]);

  const set = (k: string, v: string) => setFilters(f => ({ ...f, [k]: v }));
  const clearAll = () => setFilters({ search: '', category: '', sort: 'newest', minPrice: '', maxPrice: '' });
  const activeCount = [filters.search, filters.category, filters.minPrice, filters.maxPrice].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Page header */}
      <div className="bg-brand-charcoal py-12">
        <div className="container-wrap">
          <p className="text-brand-red text-xs tracking-[0.2em] uppercase font-semibold mb-3">Our Catalog</p>
          <h1 className="font-display font-light text-white text-4xl lg:text-5xl">All Products</h1>
          <p className="text-white/40 mt-2 text-sm">{PRODUCTS.length} styles available · MOQ 50 units</p>
        </div>
      </div>

      <div className="container-wrap py-10">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="relative flex-1 min-w-[200px]">
            <input type="text" value={filters.search} onChange={e => set('search', e.target.value)}
              placeholder="Search products, fabrics..." className="input-field pr-8 py-2.5 text-sm" />
            {filters.search && <button onClick={() => set('search', '')} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-light hover:text-brand-charcoal"><X className="w-3.5 h-3.5" /></button>}
          </div>
          <select value={filters.category} onChange={e => set('category', e.target.value)} className="select-field py-2.5 text-sm w-48">
            <option value="">All Categories</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={filters.sort} onChange={e => set('sort', e.target.value)} className="select-field py-2.5 text-sm w-44">
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="popular">Most Popular</option>
          </select>
          <button onClick={() => setSidebarOpen(v => !v)} className={cn('flex items-center gap-2 px-4 py-2.5 text-sm font-medium border transition-colors', sidebarOpen ? 'border-brand-charcoal bg-brand-charcoal text-white' : 'border-brand-pale bg-white text-brand-mid hover:border-brand-charcoal')}>
            <SlidersHorizontal className="w-4 h-4" /> Filters {activeCount > 0 && <span className="w-5 h-5 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">{activeCount}</span>}
          </button>
          <div className="ml-auto flex items-center gap-1 border border-brand-pale bg-white">
            <button onClick={() => setView('grid')} className={cn('p-2.5', view === 'grid' ? 'bg-brand-charcoal text-white' : 'text-brand-mid hover:text-brand-charcoal')}><LayoutGrid className="w-4 h-4" /></button>
            <button onClick={() => setView('list')} className={cn('p-2.5', view === 'list' ? 'bg-brand-charcoal text-white' : 'text-brand-mid hover:text-brand-charcoal')}><List className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Expanded filters */}
        {sidebarOpen && (
          <div className="bg-white border border-brand-pale p-5 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Min Price (PKR)</label>
              <input type="number" value={filters.minPrice} onChange={e => set('minPrice', e.target.value)} placeholder="0" className="input-field text-sm py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Max Price (PKR)</label>
              <input type="number" value={filters.maxPrice} onChange={e => set('maxPrice', e.target.value)} placeholder="Any" className="input-field text-sm py-2" />
            </div>
            <div className="col-span-2 flex items-end">
              <button onClick={clearAll} className="btn-ghost text-sm">Clear all filters</button>
            </div>
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-brand-mid mb-6">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-3xl text-brand-clay mb-3">No products found</p>
            <p className="text-brand-mid text-sm mb-6">Try adjusting your search or filters</p>
            <button onClick={clearAll} className="btn-outline text-sm">Clear Filters</button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return <Suspense fallback={<div className="container-wrap py-20"><div className="grid grid-cols-4 gap-5">{[...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)}</div></div>}><ProductsContent /></Suspense>;
}
