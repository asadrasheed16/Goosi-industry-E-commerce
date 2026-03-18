'use client';
import { useState } from 'react';
import { CATEGORIES } from '@/lib/mock-data';
import toast from 'react-hot-toast';
export const dynamic = 'force-dynamic';

export default function BulkPage() {
  const [form, setForm] = useState({ name:'', email:'', company:'', phone:'', country:'', category:'', quantity:'', customization:'', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k:string) => (e:any) => setForm(f=>({...f,[k]:e.target.value}));

  const submit = async (e:any) => {
    e.preventDefault();
    if (!form.name||!form.email||!form.country||!form.quantity||!form.message) { toast.error('Please fill all required fields'); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="bg-brand-charcoal py-16">
        <div className="container-wrap">
          <p className="section-eyebrow text-brand-red mb-3">B2B Export Program</p>
          <h1 className="font-display font-light text-white text-5xl lg:text-6xl">Bulk Order<br /><em className="not-italic text-brand-red">Inquiry</em></h1>
          <p className="text-white/50 mt-3 max-w-lg">MOQ 50 units · Custom branding · Worldwide export · Dedicated account manager</p>
        </div>
      </div>
      <div className="container-wrap py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Benefits */}
          <div className="space-y-6">
            <h3 className="font-display font-semibold text-2xl text-brand-charcoal">Why Choose Us</h3>
            {[['📦 Low MOQ','Start from just 50 units per style.'],['💰 Volume Discounts','Up to 40% off on large orders.'],['🎨 Custom Branding','Your logo, labels and packaging.'],['🌍 Global Shipping','We handle export documentation.'],['✅ Quality Guarantee','100% quality-checked before dispatch.'],['👤 Dedicated Manager','Personal point of contact for your account.']].map(([title,desc])=>(
              <div key={title} className="flex gap-3">
                <span className="text-xl">{title.split(' ')[0]}</span>
                <div><p className="text-sm font-semibold text-brand-charcoal">{title.split(' ').slice(1).join(' ')}</p><p className="text-xs text-brand-mid">{desc}</p></div>
              </div>
            ))}
            <div className="mt-8 border border-brand-red/30 bg-brand-red-l p-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-brand-red mb-3">Volume Pricing</p>
              {[['50-99 pcs','10% OFF'],['100-499 pcs','20% OFF'],['500-999 pcs','30% OFF'],['1000+ pcs','40% OFF']].map(([range,disc])=>(
                <div key={range} className="flex justify-between py-2 border-b border-brand-red/20 text-sm">
                  <span className="text-brand-mid">{range}</span><span className="font-semibold text-brand-red">{disc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-brand-red-l border-2 border-brand-red flex items-center justify-center mx-auto mb-6">
                  <span className="text-brand-red text-3xl">✓</span>
                </div>
                <h2 className="font-display font-semibold text-3xl text-brand-charcoal mb-3">Inquiry Submitted!</h2>
                <p className="text-brand-mid max-w-sm mx-auto">Our export team will review your requirements and contact you within 24 hours with a custom quote.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <h2 className="font-display font-semibold text-2xl text-brand-charcoal mb-6">Tell Us About Your Requirements</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Name *</label><input value={form.name} onChange={set('name')} className="input-field" placeholder="Full name" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Email *</label><input type="email" value={form.email} onChange={set('email')} className="input-field" placeholder="email@company.com" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Company</label><input value={form.company} onChange={set('company')} className="input-field" placeholder="Company name" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Phone</label><input value={form.phone} onChange={set('phone')} className="input-field" placeholder="+1 234 567 8900" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Country *</label><input value={form.country} onChange={set('country')} className="input-field" placeholder="Your country" /></div>
                  <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Quantity (units) *</label><input type="number" min="50" value={form.quantity} onChange={set('quantity')} className="input-field" placeholder="Min 50 units" /></div>
                  <div className="col-span-2"><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Product Category *</label>
                    <select value={form.category} onChange={set('category')} className="select-field">
                      <option value="">Select category</option>
                      {CATEGORIES.map(c=><option key={c.id} value={c.name}>{c.name}</option>)}
                      <option value="Mixed">Mixed / Multiple Categories</option>
                    </select>
                  </div>
                  <div className="col-span-2"><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Customization Requirements</label><input value={form.customization} onChange={set('customization')} className="input-field" placeholder="Custom labels, logo embroidery, specific colors..." /></div>
                  <div className="col-span-2"><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Message / Requirements *</label><textarea rows={5} value={form.message} onChange={set('message')} className="textarea-field" placeholder="Describe your products, quality standards, delivery timeline, and any other requirements..." /></div>
                </div>
                <button type="submit" disabled={loading} className="btn-gold w-full py-4 text-sm">{loading ? 'Submitting...' : 'Submit Bulk Inquiry →'}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
