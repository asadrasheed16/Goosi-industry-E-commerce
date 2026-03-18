import { PRODUCTS } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function EditProductPage({ params }: { params: { id: string } }) {
  const product = PRODUCTS.find(p => p.id === params.id);
  if (!product) notFound();
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="text-white/40 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
        <div>
          <h1 className="font-display font-light text-2xl text-white">Edit Product</h1>
          <p className="text-white/40 text-sm">{product.name}</p>
        </div>
      </div>
      <div className="bg-[#1a1a1a] border border-white/5 p-6">
        <p className="text-white/50 text-sm">Product editing form — connect to Supabase to enable live editing.</p>
        <div className="mt-4 space-y-2 text-xs text-white/30">
          <p>SKU: <span className="font-mono text-white/50">{product.sku}</span></p>
          <p>Category: <span className="text-white/50">{product.category_id}</span></p>
          <p>Price: <span className="text-brand-red">{product.price} PKR</span></p>
          <p>Stock: <span className="text-white/50">{product.stock}</span></p>
        </div>
        <Link href="/admin/products" className="mt-6 btn-outline text-xs px-5 py-2 inline-flex border-white/20 text-white/60 hover:text-white">← Back to Products</Link>
      </div>
    </div>
  );
}
