// lib/utils.ts - works with or without clsx/twMerge installed
export function cn(...classes: (string | undefined | null | false | Record<string, boolean>)[]): string {
  const result: string[] = [];
  for (const cls of classes) {
    if (!cls) continue;
    if (typeof cls === 'string') { result.push(cls); continue; }
    if (typeof cls === 'object') {
      for (const [key, val] of Object.entries(cls)) { if (val) result.push(key); }
    }
  }
  return result.join(' ');
}

export function formatPrice(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date));
}

export function formatRelativeDate(date: string): string {
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
  return formatDate(date);
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
}

export function truncate(str: string, length: number): string {
  return str.length > length ? `${str.substring(0, length)}...` : str;
}

export function generateOrderId(): string {
  return `ORD-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
}

export const ORDER_STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  pending:    { label: 'Pending',    color: 'text-amber-700',   bg: 'bg-amber-50 border-amber-200' },
  confirmed:  { label: 'Confirmed',  color: 'text-blue-700',    bg: 'bg-blue-50 border-blue-200' },
  processing: { label: 'Processing', color: 'text-violet-700',  bg: 'bg-violet-50 border-violet-200' },
  shipped:    { label: 'Shipped',    color: 'text-cyan-700',    bg: 'bg-cyan-50 border-cyan-200' },
  delivered:  { label: 'Delivered',  color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  cancelled:  { label: 'Cancelled',  color: 'text-red-700',     bg: 'bg-red-50 border-red-200' },
};

export const INQUIRY_STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  new:       { label: 'New',       color: 'text-blue-700',    bg: 'bg-blue-50 border-blue-200' },
  contacted: { label: 'Contacted', color: 'text-amber-700',   bg: 'bg-amber-50 border-amber-200' },
  quoted:    { label: 'Quoted',    color: 'text-violet-700',  bg: 'bg-violet-50 border-violet-200' },
  closed:    { label: 'Closed',    color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
};
