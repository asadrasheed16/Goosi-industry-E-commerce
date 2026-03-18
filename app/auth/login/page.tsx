'use client';
import { useState } from 'react';
import Link from 'next/link';
import { GoosiLogo } from '@/components/shared/GoosiLogo';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
export const dynamic = 'force-dynamic';

export default function LoginPage() {
  const [form, setForm] = useState({ email:'', password:'' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e:any) => {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
    if (error) { toast.error(error.message); setLoading(false); return; }
    toast.success('Welcome back!');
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
          <h1 className="font-display font-semibold text-3xl text-brand-charcoal">Welcome back</h1>
          <p className="text-brand-mid text-sm mt-2">Sign in to your account</p>
        </div>
        <div className="bg-white border border-brand-pale p-8">
          <form onSubmit={submit} className="space-y-4">
            <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Email</label><input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} className="input-field" placeholder="you@company.com" required /></div>
            <div><label className="block text-xs font-semibold tracking-widest uppercase text-brand-mid mb-2">Password</label><input type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} className="input-field" placeholder="••••••••" required /></div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 mt-2">{loading?'Signing in...':'Sign In'}</button>
          </form>
          <div className="mt-4 p-3 bg-brand-red-l border border-brand-red/30 text-xs text-brand-mid">
            <strong className="text-brand-red block mb-1">Demo credentials:</strong>
            Admin: admin@goosi.com / admin123<br/>User: user@goosi.com / user123
          </div>
        </div>
        <p className="text-center text-sm text-brand-mid mt-5">Don&apos;t have an account? <Link href="/auth/register" className="text-brand-charcoal font-semibold hover:text-brand-red transition-colors">Create one</Link></p>
      </div>
    </div>
  );
}
