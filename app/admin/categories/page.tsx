'use client';
import { useState } from 'react';
import Image from 'next/image';
import { CATEGORIES } from '@/lib/mock-data';
import { Category } from '@/types';
import { Edit2, Eye } from 'lucide-react';
import Link from 'next/link';

export default function AdminCategoriesPage() {
  const [cats] = useState<Category[]>(CATEGORIES);
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display font-light text-2xl text-white">Categories</h1>
        <p className="text-white/40 text-sm mt-0.5">{cats.length} categories</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cats.map(cat => (
          <div key={cat.id} className="bg-[#1a1a1a] border border-white/5 overflow-hidden group">
            <div className="relative h-36 bg-[#111]">
              <Image src={cat.image} alt={cat.name} fill className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" sizes="400px" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
              <div className="absolute bottom-3 left-4">
                <p className="text-white font-semibold text-sm">{cat.name}</p>
                <p className="text-white/40 text-xs mt-0.5">{cat.product_count} products</p>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <p className="text-xs text-white/40 truncate max-w-[200px]">{cat.description}</p>
              <div className="flex gap-2 shrink-0">
                <Link href={`/categories/${cat.slug}`} className="p-1.5 text-white/30 hover:text-white transition-colors"><Eye className="w-3.5 h-3.5" /></Link>
                <button className="p-1.5 text-white/30 hover:text-brand-red transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
