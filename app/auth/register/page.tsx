'use client';
import { useState } from 'react';
import Link from 'next/link';
import { GoosiLogo } from '@/components/shared/GoosiLogo';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
export const dynamic = 'force-dynamic';

export default function RegisterPage() {
  const [form, setForm] = useState({ name:'', email:'', company:'', password:'' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e:any) => {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { name: form.name, company: form.company } } });
    if (error) { toast.error(error.message); setLoading(false); return; }
    toast.success('Account created! Please check your email to verify.');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-charcoal flex items-center justify-center"><span className="font-display text-brand-cream font-bold text-xl">G</span></div>
            <span className="font-display font-semibold text-xl text-brand-charcoal">GOOSI INDUSTRY</span>
          </Link>
          <h1 className="font-display font-semibold text-3xl text-brand-charcoal">Create Account</h1>
          <p className="text-brand-mid text-sm mt-2">Start your wholesale journey</p>
        </div>
        <div className="bg-white border border-brand-pale p-8">
          <form onSubmit={submit} className="space-y-4">
            <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Full Name *</label><input value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} className="input-field" required /></div>
            <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Email *</label><input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} className="input-field" required /></div>
            <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Company</label><input value={form.company} onChange={e=>setForm(f=>({...f,company:e.target.value}))} className="input-field" /></div>
            <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Password *</label><input type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} className="input-field" minLength={6} required /></div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 mt-2">{loading?'Creating account...':'Create Account'}</button>
          </form>
        </div>
        <p className="text-center text-sm text-brand-mid mt-5">Already have an account? <Link href="/auth/login" className="text-brand-charcoal font-semibold hover:text-brand-red transition-colors">Sign in</Link></p>
      </div>
    </div>
  );
}
