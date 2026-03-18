'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
export const dynamic = 'force-dynamic';

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', company:'', phone:'', subject:'', message:'' });
  const [loading, setLoading] = useState(false);
  const set = (k:string) => (e:any) => setForm(f=>({...f,[k]:e.target.value}));

  const submit = async (e:any) => {
    e.preventDefault();
    if (!form.name||!form.email||!form.message) { toast.error('Please fill required fields'); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,1200));
    setLoading(false);
    toast.success('Message sent! We\'ll reply within 24 hours.');
    setForm({ name:'', email:'', company:'', phone:'', subject:'', message:'' });
  };

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="bg-brand-charcoal py-16">
        <div className="container-wrap"><p className="section-eyebrow text-brand-red mb-3">Get In Touch</p>
          <h1 className="font-display font-light text-white text-5xl">Contact Us</h1></div>
      </div>
      <div className="container-wrap py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display font-semibold text-3xl text-brand-charcoal mb-6">Send Us a Message</h2>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Full Name *</label><input value={form.name} onChange={set('name')} className="input-field" placeholder="Ahmed Khan" /></div>
                <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Email *</label><input type="email" value={form.email} onChange={set('email')} className="input-field" placeholder="ahmed@company.com" /></div>
                <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Company</label><input value={form.company} onChange={set('company')} className="input-field" placeholder="Company name" /></div>
                <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Phone</label><input value={form.phone} onChange={set('phone')} className="input-field" placeholder="+1 234 567 8900" /></div>
              </div>
              <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Subject</label><input value={form.subject} onChange={set('subject')} className="input-field" placeholder="How can we help?" /></div>
              <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Message *</label><textarea rows={5} value={form.message} onChange={set('message')} className="textarea-field" placeholder="Tell us about your requirements..." /></div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-4">{loading ? 'Sending...' : 'Send Message'}</button>
            </form>
          </div>
          <div>
            <h2 className="font-display font-semibold text-3xl text-brand-charcoal mb-6">Contact Info</h2>
            <div className="space-y-6 mb-8">
              {[['📍 Address','Lahore, Punjab, Pakistan'],['✉️ Email','export@goosi-industry.com'],['📞 Phone','+92 300 1234567'],['🕐 Business Hours','Mon–Sat: 9AM–6PM PKT']].map(([label,value])=>(
                <div key={label} className="flex gap-4 py-4 border-b border-brand-pale">
                  <span className="text-sm font-semibold text-brand-charcoal w-36">{label}</span>
                  <span className="text-sm text-brand-mid">{value}</span>
                </div>
              ))}
            </div>
            <div className="bg-brand-red-l border border-brand-red/30 p-6">
              <h3 className="font-display font-semibold text-xl text-brand-charcoal mb-2">Bulk Inquiry?</h3>
              <p className="text-sm text-brand-mid mb-4">For bulk orders and export inquiries, use our dedicated B2B form for faster response.</p>
              <a href="/bulk" className="btn-gold text-sm">Submit Bulk Inquiry →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
