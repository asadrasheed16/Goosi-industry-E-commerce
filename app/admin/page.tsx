import { MOCK_ORDERS, MOCK_INQUIRIES, PRODUCTS } from '@/lib/mock-data';
import { formatPrice, formatDate, ORDER_STATUS_CONFIG } from '@/lib/utils';
import { TrendingUp, TrendingDown, Package, ShoppingCart, MessageSquare, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

function StatCard({ label, value, change, up, icon: Icon, color }: {
  label: string; value: string | number; change: string;
  up: boolean; icon: React.ElementType; color: string;
}) {
  return (
    <div className="bg-[#1a1a1a] border border-white/5 p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9 h-9 flex items-center justify-center ${color}`}>
          <Icon className="w-4 h-4" strokeWidth={1.5} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold ${up ? 'text-emerald-400' : 'text-red-400'}`}>
          {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {change}
        </span>
      </div>
      <p className="font-display text-2xl font-light text-white">{value}</p>
      <p className="text-xs text-white/40 mt-1 tracking-wide">{label}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const paidOrders = MOCK_ORDERS.filter(o => o.payment_status === 'paid');
  const totalRevenue = paidOrders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = MOCK_ORDERS.filter(o => o.status === 'pending').length;
  const newInquiries = MOCK_INQUIRIES.filter(i => i.status === 'new').length;
  const lowStock = PRODUCTS.filter(p => p.stock < 100).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-light text-3xl text-white">Dashboard</h1>
        <p className="text-white/40 text-sm mt-1">Welcome back. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Alert banners */}
      {(pendingOrders > 0 || newInquiries > 0) && (
        <div className="flex flex-wrap gap-3">
          {pendingOrders > 0 && (
            <Link href="/admin/orders" className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2.5 text-xs text-amber-400 hover:bg-amber-500/15 transition-colors">
              <AlertTriangle className="w-3.5 h-3.5" />
              {pendingOrders} pending order{pendingOrders > 1 ? 's' : ''} awaiting confirmation →
            </Link>
          )}
          {newInquiries > 0 && (
            <Link href="/admin/inquiries" className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2.5 text-xs text-blue-400 hover:bg-blue-500/15 transition-colors">
              <MessageSquare className="w-3.5 h-3.5" />
              {newInquiries} new bulk inquir{newInquiries > 1 ? 'ies' : 'y'} →
            </Link>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Revenue"    value={formatPrice(totalRevenue)}   change="+18.2%" up icon={TrendingUp}   color="bg-brand-red/10 text-brand-red" />
        <StatCard label="Total Orders"     value={MOCK_ORDERS.length}          change="+8.5%"  up icon={ShoppingCart} color="bg-blue-500/10 text-blue-400" />
        <StatCard label="Products Listed"  value={PRODUCTS.length}             change="+3 new" up icon={Package}      color="bg-violet-500/10 text-violet-400" />
        <StatCard label="Bulk Inquiries"   value={MOCK_INQUIRIES.length}       change="+12%"   up icon={MessageSquare} color="bg-emerald-500/10 text-emerald-400" />
      </div>

      {/* Two-column tables */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white">Recent Orders</h3>
            <Link href="/admin/orders" className="text-xs text-brand-red hover:underline">View all →</Link>
          </div>
          <div className="divide-y divide-white/5">
            {MOCK_ORDERS.slice(0, 5).map(order => {
              const cfg = ORDER_STATUS_CONFIG[order.status];
              return (
                <div key={order.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-white/3 transition-colors">
                  <div>
                    <p className="font-mono text-xs text-white/70 font-medium">{order.id}</p>
                    <p className="text-[11px] text-white/30 mt-0.5">{order.profile?.name} · {formatDate(order.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`badge border text-[10px] ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                    <span className="text-xs font-semibold text-brand-red">{formatPrice(order.total)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white">Bulk Inquiries</h3>
            <Link href="/admin/inquiries" className="text-xs text-brand-red hover:underline">View all →</Link>
          </div>
          <div className="divide-y divide-white/5">
            {MOCK_INQUIRIES.slice(0, 4).map(inq => (
              <div key={inq.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-white/3 transition-colors">
                <div>
                  <p className="text-xs text-white/70 font-medium">{inq.name}</p>
                  <p className="text-[11px] text-white/30 mt-0.5">{inq.company || inq.email} · {inq.country}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[10px] text-white/40">{inq.product_category}</span>
                  <span className="text-xs font-semibold text-brand-red">{Number(inq.quantity).toLocaleString()} pcs</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low stock alert */}
      {lowStock > 0 && (
        <div className="bg-[#1a1a1a] border border-white/5 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              Low Stock Alert
            </h3>
            <Link href="/admin/products" className="text-xs text-brand-red hover:underline">Manage →</Link>
          </div>
          <div className="divide-y divide-white/5">
            {PRODUCTS.filter(p => p.stock < 100).map(p => (
              <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
                <p className="text-xs text-white/70 font-medium truncate max-w-sm">{p.name}</p>
                <span className="text-xs font-semibold text-amber-400 shrink-0">{p.stock} units left</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
