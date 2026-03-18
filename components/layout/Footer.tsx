import Link from 'next/link';
import { GoosiLogo } from '@/components/shared/GoosiLogo';
import { CATEGORIES } from '@/lib/mock-data';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream/60">
      <div className="container-wrap py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-brand-cream flex items-center justify-center">
                <span className="font-display text-brand-charcoal font-bold text-lg leading-none">G</span>
              </div>
              <div>
                <p className="font-display font-semibold text-lg text-brand-cream leading-none">GOOSI</p>
                <p className="text-[9px] tracking-[0.3em] text-brand-clay font-sans uppercase leading-none mt-0.5">INDUSTRY</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">Pakistan&apos;s premier apparel manufacturer, delivering world-class quality to brands and retailers across 35+ countries since 2008.</p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2"><span className="text-brand-red">📍</span> Lahore, Punjab, Pakistan</p>
              <p className="flex items-center gap-2"><span className="text-brand-red">✉️</span> export@goosi-industry.com</p>
              <p className="flex items-center gap-2"><span className="text-brand-red">📞</span> +92 300 1234567</p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-brand-cream text-xs font-semibold tracking-[0.2em] uppercase mb-5">Catalog</h4>
            <ul className="space-y-3">
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <Link href={`/categories/${cat.slug}`} className="text-sm hover:text-brand-cream transition-colors">{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-brand-cream text-xs font-semibold tracking-[0.2em] uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {[['About Us', '/about'], ['Manufacturing', '/about#manufacturing'], ['Quality Standards', '/about#quality'], ['Bulk Orders', '/bulk'], ['Contact', '/contact']].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm hover:text-brand-cream transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* B2B */}
          <div>
            <h4 className="text-brand-cream text-xs font-semibold tracking-[0.2em] uppercase mb-5">For Buyers</h4>
            <ul className="space-y-3 mb-6">
              {[['Request a Quote', '/bulk'], ['Download Catalog', '/bulk#catalog'], ['Become a Partner', '/bulk#partner'], ['Shipping & Logistics', '/contact'], ['Track Order', '/dashboard/orders']].map(([label, href]) => (
                <li key={href}><Link href={href} className="text-sm hover:text-brand-cream transition-colors">{label}</Link></li>
              ))}
            </ul>
            <div className="border border-brand-red/30 p-4">
              <p className="text-brand-red text-xs font-semibold tracking-widest uppercase mb-1">MOQ from 50 units</p>
              <p className="text-xs text-brand-cream/50">Custom branding · OEM · Private label</p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-wrap gap-4">
            {['ISO 9001:2015', 'OEKO-TEX® Certified', 'GOTS Organic', 'SA8000 Compliant', 'BSCI Audited'].map(cert => (
              <span key={cert} className="text-xs tracking-wide text-brand-cream/40 border border-white/10 px-3 py-1">{cert}</span>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-cream/30">© {new Date().getFullYear()} Goosi Industry. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-brand-cream/30 hover:text-brand-cream/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-brand-cream/30 hover:text-brand-cream/60 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
