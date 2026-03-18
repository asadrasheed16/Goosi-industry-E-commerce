'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, User, Heart, ChevronDown, LogOut, Settings, Package, LayoutDashboard } from 'lucide-react';
import Image from 'next/image';
import { GoosiLogo } from '@/components/shared/GoosiLogo';
import { useCartStore, useAuthStore } from '@/store';
import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/mock-data';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

const ANN = [
  'Free samples on first bulk order',
  'MOQ from 50 units per style',
  'ISO 9001:2015 Certified',
  'Export to 30+ countries',
  'Custom branding & OEM available',
];

export default function Navbar() {
  // ── ALL hooks must come BEFORE any early return ──
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [searchQ, setSearchQ]         = useState('');
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [annIdx, setAnnIdx]           = useState(0);

  const pathname = usePathname();
  const router   = useRouter();
  const { totalItems, openCart } = useCartStore();
  const { user } = useAuthStore();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCatalogOpen(false);
  }, [pathname]);

  useEffect(() => {
    const t = setInterval(() => setAnnIdx(i => (i + 1) % ANN.length), 3500);
    return () => clearInterval(t);
  }, []);

  // ── Early return AFTER all hooks ──
  if (pathname.startsWith('/admin')) return null;

  const count = totalItems();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQ.trim()) return;
    setSearchOpen(false);
    router.push(`/products?search=${encodeURIComponent(searchQ.trim())}`);
    setSearchQ('');
  };

  const handleSignOut = async () => {
    const sb = createClient();
    await sb.auth.signOut();
    toast.success('Signed out');
    setUserMenuOpen(false);
    router.push('/');
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand-charcoal overflow-hidden py-2.5">
        <div className="container-wrap flex items-center justify-between">
          <div className="flex-1 text-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={annIdx}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-[11px] tracking-[0.18em] uppercase font-medium text-white/60"
              >
                {ANN[annIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="hidden lg:flex items-center gap-6 shrink-0 ml-6">
            <Link href="/about" className="text-[11px] tracking-widest uppercase text-white/50 hover:text-brand-red transition-colors">About</Link>
            <Link href="/contact" className="text-[11px] tracking-widest uppercase text-white/50 hover:text-brand-red transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-brand-pale shadow-sm'
          : 'bg-brand-cream border-b border-brand-pale'
      )}>
        <div className="container-wrap">
          <div className="flex items-center h-16 lg:h-20 gap-6">

            {/* Logo */}
            <GoosiLogo href="/" size="md" />

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 ml-6">
              {[
                { href: '/',       label: 'Home' },
                { href: '/bulk',   label: 'Bulk & Export' },
                { href: '/about',  label: 'About' },
                { href: '/contact',label: 'Contact' },
              ].map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 text-sm tracking-wide transition-colors',
                    isActive(item.href)
                      ? 'text-brand-black font-semibold'
                      : 'text-brand-mid hover:text-brand-black'
                  )}
                >
                  {item.label}
                </Link>
              ))}

              {/* Catalog dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCatalogOpen(true)}
                onMouseLeave={() => setCatalogOpen(false)}
              >
                <button className={cn(
                  'flex items-center gap-1.5 px-4 py-2 text-sm tracking-wide transition-colors',
                  (isActive('/products') || isActive('/categories'))
                    ? 'text-brand-black font-semibold'
                    : 'text-brand-mid hover:text-brand-black'
                )}>
                  Catalog
                  <ChevronDown className={cn('w-3.5 h-3.5 transition-transform duration-200', catalogOpen && 'rotate-180')} />
                </button>

                <AnimatePresence>
                  {catalogOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-1 w-[480px] bg-white border border-brand-pale shadow-xl p-5 z-50"
                    >
                      <Link
                        href="/products"
                        className="flex items-center justify-between p-3 bg-brand-cream hover:bg-brand-sand transition-colors mb-3 border border-brand-pale"
                      >
                        <span className="text-sm font-semibold text-brand-black">View All Products</span>
                        <span className="text-xs text-brand-red font-medium">Browse catalog →</span>
                      </Link>
                      <div className="grid grid-cols-2 gap-1.5">
                        {CATEGORIES.map(cat => (
                          <Link
                            key={cat.id}
                            href={`/categories/${cat.slug}`}
                            className="flex items-center gap-3 p-2.5 hover:bg-brand-cream transition-colors group"
                          >
                            <div className="w-9 h-9 bg-brand-sand overflow-hidden shrink-0 relative">
                              <Image
                                src={cat.image}
                                alt={cat.name}
                                fill
                                sizes="36px"
                                className="object-cover group-hover:scale-110 transition-transform duration-300"
                              />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-brand-black group-hover:text-brand-red transition-colors">{cat.name}</p>
                              <p className="text-[10px] text-brand-light">{cat.product_count} styles</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right actions */}
            <div className="ml-auto flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-brand-mid hover:text-brand-black transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" strokeWidth={1.5} />
              </button>

              <Link href="/dashboard/wishlist" className="hidden sm:flex p-2.5 text-brand-mid hover:text-brand-black transition-colors">
                <Heart className="w-5 h-5" strokeWidth={1.5} />
              </Link>

              {/* User dropdown */}
              <div className="relative">
                <button
                  onClick={() => user ? setUserMenuOpen(v => !v) : router.push('/auth/login')}
                  className="p-2.5 text-brand-mid hover:text-brand-black transition-colors"
                  aria-label="Account"
                >
                  <User className="w-5 h-5" strokeWidth={1.5} />
                </button>
                <AnimatePresence>
                  {userMenuOpen && user && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-1 w-52 bg-white border border-brand-pale shadow-xl py-1.5 z-50"
                    >
                      <div className="px-4 py-3 border-b border-brand-pale">
                        <p className="text-sm font-semibold text-brand-black truncate">{user.name}</p>
                        <p className="text-xs text-brand-light truncate">{user.email}</p>
                      </div>
                      {[
                        { href: '/dashboard',        label: 'Dashboard', icon: LayoutDashboard },
                        { href: '/dashboard/orders', label: 'My Orders', icon: Package },
                      ].map(({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-brand-slate hover:bg-brand-cream transition-colors"
                        >
                          <Icon className="w-3.5 h-3.5" /> {label}
                        </Link>
                      ))}
                      {user.role === 'admin' && (
                        <Link
                          href="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-brand-red hover:bg-brand-red-l transition-colors border-t border-brand-pale mt-1"
                        >
                          <Settings className="w-3.5 h-3.5" /> Admin Panel
                        </Link>
                      )}
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-brand-pale"
                      >
                        <LogOut className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative p-2.5 text-brand-mid hover:text-brand-black transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-brand-red text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </button>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(v => !v)}
                className="lg:hidden p-2.5 text-brand-mid hover:text-brand-black transition-colors ml-1"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden border-t border-brand-pale bg-white overflow-hidden"
            >
              <nav className="container-wrap py-5 space-y-1">
                {[
                  { href: '/',        label: 'Home' },
                  { href: '/products',label: 'All Products' },
                  ...CATEGORIES.map(c => ({ href: `/categories/${c.slug}`, label: `  ${c.name}` })),
                  { href: '/bulk',    label: 'Bulk & Export' },
                  { href: '/about',   label: 'About Us' },
                  { href: '/contact', label: 'Contact' },
                ].map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-2.5 text-sm text-brand-slate hover:text-brand-red border-b border-brand-pale/60 last:border-0 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-brand-pale">
                  {user ? (
                    <Link href="/dashboard" className="block py-2 text-sm text-brand-red font-semibold">My Account</Link>
                  ) : (
                    <Link href="/auth/login" className="block py-2 text-sm text-brand-red font-semibold">Sign In / Register</Link>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-charcoal/85 backdrop-blur-sm z-[100] flex items-start justify-center pt-24 lg:pt-36"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl mx-4"
            >
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-mid" />
                <input
                  autoFocus
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                  placeholder="Search products, fabrics, categories..."
                  className="w-full pl-14 pr-14 py-5 bg-white text-brand-black text-lg font-sans focus:outline-none placeholder:text-brand-light"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-mid hover:text-brand-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Oxford Shirts', 'Polo Shirts', 'Sportswear', 'Uniforms', 'Abayas', "Kids' Wear"].map(tag => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/products?search=${encodeURIComponent(tag)}`);
                    }}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-sm transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
