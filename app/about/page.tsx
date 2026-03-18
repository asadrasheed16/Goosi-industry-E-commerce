import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = { title: 'About Us — Goosi Industry' };

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Hero */}
      <div className="relative h-80 lg:h-[500px] overflow-hidden bg-brand-charcoal">
        <Image src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=70" alt="Factory" fill className="object-cover opacity-40" sizes="100vw" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-wrap">
            <p className="section-eyebrow text-brand-red mb-4">Our Story</p>
            <h1 className="font-display font-light text-white text-5xl lg:text-7xl leading-none">Built on<br /><em className="not-italic text-brand-red">Craft.</em></h1>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container-wrap">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <p className="section-eyebrow">Who We Are</p>
              <h2 className="section-heading mb-6">15+ Years of<br /><em className="not-italic text-brand-red">Manufacturing Excellence</em></h2>
              <p className="text-brand-mid leading-relaxed mb-4">Founded in 2008 in Lahore, Goosi Industry began as a small tailoring unit with a simple mission: make clothes that last. Today we operate a 50,000 sq ft facility with 400+ workers and export to 35+ countries.</p>
              <p className="text-brand-mid leading-relaxed mb-8">From premium Oxford shirts to high-performance sportswear, every garment is crafted with the same obsessive attention to detail that defined us on day one.</p>
              <Link href="/bulk" className="btn-primary">Work With Us <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="relative h-96 lg:h-[500px]">
              <Image src="https://images.unsplash.com/photo-1612423284934-2850a4ea6b0f?w=800&q=80" alt="Factory floor" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
          {/* Stats */}
          <div id="manufacturing" className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-brand-pale mb-24">
            {[['400+','Team Members'],['50K+','Monthly Capacity'],['35+','Export Countries'],['14','Quality Checkpoints']].map(([val,label])=>(
              <div key={label} className="bg-white text-center py-10 px-6">
                <p className="font-display text-5xl text-brand-red mb-2">{val}</p>
                <p className="text-sm text-brand-mid tracking-wide">{label}</p>
              </div>
            ))}
          </div>
          {/* Quality */}
          <div id="quality" className="mb-24">
            <div className="text-center mb-12">
              <p className="section-eyebrow">Our Certifications</p>
              <h2 className="section-heading">Quality You Can<br /><em className="not-italic text-brand-red">Trust</em></h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[['ISO 9001:2015','International quality management system certification ensuring consistent, high-quality manufacturing processes.'],['OEKO-TEX® Standard 100','Our fabrics are tested for harmful substances. Safe for all skin types including babies.'],['SA8000 Compliant','We uphold ethical labour standards: fair wages, safe conditions, no child labour.']].map(([title,desc])=>(
                <div key={title} className="border border-brand-pale bg-white p-8">
                  <div className="w-12 h-12 bg-brand-red-l border border-brand-red/30 flex items-center justify-center mb-4">
                    <span className="text-brand-red font-display font-bold text-lg">✓</span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-brand-charcoal mb-3">{title}</h3>
                  <p className="text-sm text-brand-mid leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
