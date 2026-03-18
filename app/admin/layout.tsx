'use client';
import { useState } from 'react';
import { GoosiLogo } from '@/components/shared/GoosiLogo';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingCart, MessageSquare, Users, Tag, LogOut, Menu, X, ChevronRight, Bell } from 'lucide-react';
import { useAuthStore } from '@/store';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/inquiries', label: 'Bulk Inquiries', icon: MessageSquare },
  { href: '/admin/categories', label: 'Categories', icon: Tag },
  { href: '/admin/users', label: 'Users', icon: Users },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href) && href !== '/admin';

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success('Signed out');
    router.push('/');
  };

  const Sidebar = () => (
    <div className="flex flex-col h-full bg-[#141414] border-r border-white/5">
      <div className="px-5 py-6 border-b border-white/5 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="font-display text-xl font-light text-white tracking-[0.06em] leading-none">GOOSI</span>
          <span className="text-[8px] tracking-[0.3em] uppercase text-brand-red font-medium mt-0.5">Admin</span>
        </Link>
        <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/40 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        <p className="px-3 py-2 text-[9px] tracking-[0.2em] uppercase text-white/25 font-semibold">Main</p>
        {NAV.map(item => (
          <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
            className={cn('admin-nav-item', isActive(item.href, item.exact) ? 'active' : '')}>
            <item.icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            {item.label}
          </Link>
        ))}
        <div className="pt-4 mt-2 border-t border-white/5">
          <Link href="/" className="admin-nav-item">
            <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            View Store
          </Link>
        </div>
      </nav>
      <div className="p-4 border-t border-white/5 space-y-1">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-7 h-7 bg-brand-red flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white truncate">{user?.name || 'Admin'}</p>
            <p className="text-[10px] text-white/30 truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={handleSignOut} className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 transition-colors">
          <LogOut className="w-3.5 h-3.5" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex">
      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={cn('fixed lg:static inset-y-0 left-0 z-50 w-60 transition-transform duration-300 lg:translate-x-0', sidebarOpen ? 'translate-x-0' : '-translate-x-full')}>
        <Sidebar />
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#141414] border-b border-white/5 h-14 flex items-center justify-between px-5 shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-white/40 hover:text-white p-1">
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden lg:flex items-center gap-2 text-xs text-white/30">
              <span>Admin</span>
              {pathname !== '/admin' && (<><ChevronRight className="w-3 h-3" /><span className="text-white/60 capitalize">{pathname.split('/').pop()?.replace('-',' ')}</span></>)}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 text-white/40 hover:text-white transition-colors">
              <Bell className="w-4 h-4" strokeWidth={1.5} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-red rounded-full" />
            </button>
            <Link href="/" className="text-xs text-brand-red hover:underline transition-colors px-3 py-1.5 border border-brand-red/30 hover:border-brand-red">← Store</Link>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6 bg-[#0f0f0f]">{children}</main>
      </div>
    </div>
  );
}
