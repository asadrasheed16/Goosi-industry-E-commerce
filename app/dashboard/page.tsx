'use client';
import Link from 'next/link';
import { Package, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuthStore, useWishlistStore, useCartStore } from '@/store';
import { MOCK_ORDERS } from '@/lib/mock-data';
import { formatPrice, formatDate, ORDER_STATUS_CONFIG } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { ids: wishlistIds } = useWishlistStore();
  const { totalItems } = useCartStore();
  const recentOrders = MOCK_ORDERS.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="bg-brand-charcoal text-white p-6 lg:p-8">
        <p className="text-brand-clay text-sm tracking-wide mb-1">Welcome back</p>
        <h1 className="font-display font-light text-3xl lg:text-4xl">{user?.name || 'My Account'}</h1>
        {user?.company && <p className="text-brand-clay text-sm mt-1">{user.company}</p>}
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Package, label: 'Total Orders', val: MOCK_ORDERS.length, href: '/dashboard/orders', color: 'text-brand-red bg-brand-red-l' },
          { icon: Heart, label: 'Wishlist', val: wishlistIds.length, href: '/dashboard/wishlist', color: 'text-red-500 bg-red-50' },
          { icon: ShoppingBag, label: 'Cart Items', val: totalItems(), href: '/cart', color: 'text-blue-600 bg-blue-50' },
        ].map(({ icon: Icon, label, val, href, color }) => (
          <Link key={label} href={href} className="bg-white border border-brand-pale p-5 hover:border-brand-clay transition-colors group">
            <div className={`w-9 h-9 flex items-center justify-center mb-3 ${color}`}>
              <Icon className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <p className="font-display text-2xl font-light text-brand-charcoal">{val}</p>
            <p className="text-xs text-brand-mid mt-1 flex items-center gap-1 group-hover:text-brand-red transition-colors">
              {label} <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
          </Link>
        ))}
      </div>
      <div className="bg-white border border-brand-pale">
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-pale">
          <h2 className="font-semibold text-brand-charcoal text-sm">Recent Orders</h2>
          <Link href="/dashboard/orders" className="text-xs text-brand-red hover:underline font-medium">View all →</Link>
        </div>
        <div className="divide-y divide-brand-pale">
          {recentOrders.map(order => {
            const cfg = ORDER_STATUS_CONFIG[order.status];
            return (
              <div key={order.id} className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-brand-cream transition-colors">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-brand-charcoal">{order.id}</p>
                  <p className="text-xs text-brand-light mt-0.5">{formatDate(order.created_at)} · {order.items.length} item(s)</p>
                </div>
                <span className={`badge border text-[10px] shrink-0 ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                <p className="font-semibold text-brand-charcoal text-sm shrink-0">{formatPrice(order.total)}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Link href="/bulk" className="bg-brand-red-l border border-brand-red/20 p-5 hover:border-brand-red transition-colors group">
          <p className="font-semibold text-brand-charcoal text-sm">Request Bulk Quote</p>
          <p className="text-xs text-brand-mid mt-1">Get custom pricing for large orders</p>
          <p className="text-xs text-brand-red mt-3 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">Submit inquiry <ArrowRight className="w-3 h-3" /></p>
        </Link>
        <Link href="/contact" className="bg-brand-sand border border-brand-pale p-5 hover:border-brand-clay transition-colors group">
          <p className="font-semibold text-brand-charcoal text-sm">Talk to Our Team</p>
          <p className="text-xs text-brand-mid mt-1">Questions about your order or products</p>
          <p className="text-xs text-brand-charcoal mt-3 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">Contact us <ArrowRight className="w-3 h-3" /></p>
        </Link>
      </div>
    </div>
  );
}
