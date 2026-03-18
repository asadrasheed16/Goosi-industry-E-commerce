'use client';
import { useState } from 'react';
import { useAuthStore } from '@/store';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', company: user?.company || '', country: user?.country || '' });
  const [saving, setSaving] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('profiles').update(form).eq('id', user?.id);
      if (error) throw error;
      toast.success('Profile updated!');
    } catch (err: any) {
      toast.error(err.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display font-light text-2xl text-brand-charcoal">My Profile</h2>
      <div className="bg-white border border-brand-pale p-6">
        <form onSubmit={handleSave} className="space-y-5 max-w-lg">
          <div className="grid sm:grid-cols-2 gap-5">
            <div><label className="block text-xs font-semibold text-brand-charcoal tracking-wide mb-2">Full Name</label><input className="input-field text-sm" value={form.name} onChange={set('name')} /></div>
            <div><label className="block text-xs font-semibold text-brand-charcoal tracking-wide mb-2">Email</label><input className="input-field text-sm bg-brand-cream cursor-not-allowed" value={user?.email || ''} readOnly /></div>
            <div><label className="block text-xs font-semibold text-brand-charcoal tracking-wide mb-2">Phone</label><input className="input-field text-sm" value={form.phone} onChange={set('phone')} placeholder="+1 234 567 8900" /></div>
            <div><label className="block text-xs font-semibold text-brand-charcoal tracking-wide mb-2">Company</label><input className="input-field text-sm" value={form.company} onChange={set('company')} placeholder="Your company" /></div>
            <div className="sm:col-span-2"><label className="block text-xs font-semibold text-brand-charcoal tracking-wide mb-2">Country</label><input className="input-field text-sm" value={form.country} onChange={set('country')} placeholder="United Kingdom" /></div>
          </div>
          <button type="submit" disabled={saving} className="btn-primary px-8 py-2.5 text-sm">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
      <div className="bg-brand-sand border border-brand-pale p-5 max-w-lg">
        <p className="text-xs font-semibold text-brand-charcoal mb-1">Account Type</p>
        <p className="text-sm text-brand-mid capitalize">{user?.role || 'user'}</p>
        <p className="text-xs text-brand-light mt-3">Member since {user?.created_at ? new Date(user.created_at).getFullYear() : '2024'}</p>
      </div>
    </div>
  );
}
