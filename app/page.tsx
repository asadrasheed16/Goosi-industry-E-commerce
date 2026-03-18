import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Factory, Globe2, Award, Truck } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { PRODUCTS, CATEGORIES } from '@/lib/mock-data';

export default function HomePage() {
  const featured = PRODUCTS
    .filter(p => p.featured)
    .slice(0, 8)
    .map(p => ({ ...p, category: CATEGORIES.find(c => c.id === p.category_id) }));

  return (
    <>
      {/* ───── HERO ───── */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-brand-charcoal">
        {/* Background collage */}
        <div className="absolute inset-0 grid grid-cols-3 gap-0.5 opacity-25">
          {[
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=70&fit=crop',
            'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=700&q=70&fit=crop',
            'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=700&q=70&fit=crop',
          ].map((src, i) => (
            <div key={i} className="relative overflow-hidden">
              <Image src={src} alt="" fill className="object-cover" sizes="33vw" priority={i === 0} />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/65 to-brand-charcoal/20" />

        {/* Content */}
        <div className="relative z-10 container-wrap pb-16 lg:pb-24 w-full">
          <div className="max-w-3xl">
            <p className="section-eyebrow text-brand-red animate-fade-up mb-2">
              Sialkot, Pakistan — Est. 2009
            </p>
            <h1
              className="font-display font-light text-5xl sm:text-6xl lg:text-[5.5rem] text-white leading-[1.02] animate-fade-up"
              style={{ animationDelay: '0.1s' }}
            >
              Crafted for<br />
              <em className="italic text-brand-red">Global Brands</em>
            </h1>
            <p
              className="mt-6 text-brand-clay text-base lg:text-lg leading-relaxed max-w-xl animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              Premium apparel manufacturing — men&apos;s wear, women&apos;s wear, sportswear, uniforms & custom OEM.
              Trusted by 500+ brands across 30 countries.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link href="/products" className="btn-gold px-8 py-3.5 text-sm tracking-wide">
                View Catalog <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bulk"
                className="flex items-center gap-2 px-8 py-3.5 border border-white/20 text-white text-sm font-semibold tracking-wide hover:border-brand-red hover:text-brand-red transition-colors"
              >
                Request Bulk Quote
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border-t border-white/10 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            {[
              { num: '500+',  label: 'Global Brands' },
              { num: '30+',   label: 'Export Countries' },
              { num: '15+',   label: 'Years Experience' },
              { num: '1M+',   label: 'Garments / Month' },
            ].map(s => (
              <div key={s.label} className="bg-white/5 px-6 py-5">
                <p className="font-display text-3xl font-light text-white">{s.num}</p>
                <p className="text-xs tracking-widest uppercase text-brand-clay mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── MARQUEE ───── */}
      <div className="bg-brand-red overflow-hidden py-3">
        <div className="flex animate-marquee whitespace-nowrap w-max">
          {[...Array(2)].fill(
            ['Free Samples Available', 'ISO 9001:2015 Certified', 'MOQ from 50 units', 'Custom Branding & OEM', 'OEKO-TEX Certified', 'Fast Turnaround', 'Export Worldwide']
          ).flat().map((t, i) => (
            <span key={i} className="inline-flex items-center gap-10 text-white text-[11px] tracking-[0.25em] uppercase font-semibold px-8">
              {t}
              <span className="w-1 h-1 rounded-full bg-white/50" />
            </span>
          ))}
        </div>
      </div>

      {/* ───── CATEGORIES ───── */}
      <section className="section bg-brand-cream">
        <div className="container-wrap">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-eyebrow">Our Range</p>
              <h2 className="section-heading">Shop by <em>Category</em></h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-brand-charcoal hover:text-brand-red transition-colors">
              All products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="group relative overflow-hidden aspect-[3/4]"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 border-2 border-brand-red opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold text-xs leading-tight">{cat.name}</p>
                  <p className="text-white/50 text-[10px] mt-0.5">{cat.product_count} styles</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURED PRODUCTS ───── */}
      <section className="section bg-white">
        <div className="container-wrap">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-eyebrow">Bestsellers</p>
              <h2 className="section-heading">Featured <em>Collection</em></h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-brand-charcoal hover:text-brand-red transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link href="/products" className="btn-outline">Browse All Products</Link>
          </div>
        </div>
      </section>

      {/* ───── HOW WE WORK ───── */}
      <section className="section bg-brand-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
        <div className="container-wrap relative z-10">
          <div className="text-center mb-14">
            <p className="section-eyebrow text-brand-red">How We Work</p>
            <h2 className="font-display font-light text-4xl lg:text-6xl text-white leading-tight">
              From Concept to <em className="italic text-brand-red">Delivery</em>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Submit Inquiry', desc: 'Share your requirements — product type, quantities, quality specs, and any customization needs.' },
              { step: '02', title: 'Free Samples',   desc: 'We produce and send physical samples at no charge. Approve quality before bulk production.' },
              { step: '03', title: 'Production',     desc: 'Your order enters our state-of-the-art facility with real-time progress updates throughout.' },
              { step: '04', title: 'QC & Delivery',  desc: 'AQL inspection, packing to your specs, and reliable global shipping door-to-door.' },
            ].map((item, i) => (
              <div key={i} className="relative pl-5 border-l border-white/10">
                <p className="font-display text-5xl font-light text-brand-red/20 mb-3">{item.step}</p>
                <h3 className="font-semibold text-white text-sm mb-2">{item.title}</h3>
                <p className="text-brand-light text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/bulk" className="btn-gold px-10 py-3.5">
              Start a Bulk Order
            </Link>
          </div>
        </div>
      </section>

      {/* ───── EXPORT CTA ───── */}
      <section className="relative overflow-hidden bg-brand-sand border-t border-brand-clay/20">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&fit=crop"
            alt="Manufacturing"
            fill
            className="object-cover"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-sand via-brand-sand/50 to-transparent" />
        </div>
        <div className="container-wrap section relative z-10">
          <div className="max-w-xl">
            <p className="section-eyebrow">B2B & Wholesale</p>
            <h2 className="section-heading">Ready to Scale<br /><em>Your Brand?</em></h2>
            <p className="section-subheading max-w-md">
              From 50 pieces to 100,000+. Free samples, competitive pricing, and a dedicated export manager for every client.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                'Free physical samples before bulk order',
                'Custom labels, hangtags & packaging',
                'MOQ as low as 50 units per style',
                'Up to 40% discount on large volume orders',
              ].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-brand-slate">
                  <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/bulk" className="btn-primary px-8 py-3.5">Get a Free Quote</Link>
              <Link href="/contact" className="btn-outline px-8 py-3.5">Talk to Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───── TRUST PILLARS ───── */}
      <section className="section-sm bg-white border-t border-brand-pale">
        <div className="container-wrap">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Factory, title: 'In-House Manufacturing', desc: '200,000 sq ft facility with 1,200+ skilled workers and modern machinery.' },
              { icon: Award,   title: 'ISO 9001:2015',          desc: 'Internationally certified quality management with full traceability.' },
              { icon: Globe2,  title: '30+ Countries',           desc: 'Proven global export track record with partnerships since 2009.' },
              { icon: Truck,   title: 'On-Time Delivery',        desc: '98.4% on-time delivery rate across all orders and destinations.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col gap-3">
                <div className="w-10 h-10 bg-brand-red-l flex items-center justify-center">
                  <Icon className="w-5 h-5 text-brand-red" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-brand-charcoal text-sm">{title}</h3>
                <p className="text-sm text-brand-light leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CERTIFICATIONS ───── */}
      <section className="section-sm bg-brand-cream border-t border-brand-pale">
        <div className="container-wrap text-center">
          <p className="text-xs tracking-[0.2em] uppercase text-brand-light font-medium mb-8">
            Certified & Compliant
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-6">
            {['ISO 9001:2015', 'OEKO-TEX® Standard 100', 'GOTS Certified', 'BSCI Audited', 'SEDEX Member', 'Better Work'].map(cert => (
              <div
                key={cert}
                className="px-5 py-2.5 border border-brand-clay/30 text-sm font-medium text-brand-slate hover:border-brand-red hover:text-brand-red transition-colors cursor-default"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
