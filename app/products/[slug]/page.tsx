import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { ProductDetailClient } from './ProductDetailClient';

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return PRODUCTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = PRODUCTS.find(p => p.slug === params.slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.images[0] }] },
  };
}

export default function ProductDetailPage({ params }: Props) {
  const product = PRODUCTS.find(p => p.slug === params.slug);
  if (!product) notFound();

  const category = CATEGORIES.find(c => c.id === product.category_id);
  const related = PRODUCTS.filter(p => p.category_id === product.category_id && p.id !== product.id).slice(0, 4).map(p => ({ ...p, category }));

  return <ProductDetailClient product={{ ...product, category }} related={related} />;
}
