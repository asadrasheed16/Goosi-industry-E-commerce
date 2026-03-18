'use client';
import Link from 'next/link';
import { GoosiLogo } from '@/components/shared/GoosiLogo';
import { usePathname } from 'next/navigation';
import { ShoppingBag, User, Heart, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store';

const NAV = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/orders', label: 'My Orders', icon: ShoppingBag },
  { href: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="bg-brand-charcoal py-10">
        <div className="container-wrap">
          <p className="text-brand-red text-xs tracking-widest uppercase font-semibold mb-2">My Account</p>
          <h1 className="font-display font-light text-white text-4xl">Dashboard</h1>
          {user && <p className="text-white/40 text-sm mt-1">{user.name} · {user.email}</p>}
        </div>
      </div>
      <div className="container-wrap py-10">
        <div className="grid lg:grid-cols-4 gap-8">
          <aside>
            <nav className="bg-white border border-brand-pale">
              {NAV.map(({ href, label, icon: Icon, exact }) => {
                const active = exact ? pathname === href : pathname.startsWith(href);
                return (
                  <Link key={href} href={href} className={cn('flex items-center gap-3 px-5 py-4 text-sm font-medium border-b border-brand-pale/60 last:border-0 transition-colors', active ? 'bg-brand-charcoal text-white' : 'text-brand-mid hover:text-brand-charcoal hover:bg-brand-cream')}>
                    <Icon className="w-4 h-4" /> {label}
                  </Link>
                );
              })}
            </nav>
          </aside>
          <main className="lg:col-span-3">{children}</main>
        </div>
      </div>
    </div>
  );
}
