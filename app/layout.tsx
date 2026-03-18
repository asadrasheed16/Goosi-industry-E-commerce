// app/layout.tsx
import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';
import AuthProvider from '@/components/shared/AuthProvider';
import { Toaster } from 'react-hot-toast';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  title: {
    default: 'Goosi Industry — Premium Apparel Manufacturer',
    template: '%s | Goosi Industry',
  },
  description: "Pakistan's leading apparel manufacturer. Premium quality clothing for men, women and children. B2B export, custom OEM manufacturing, minimum order 50 units.",
  keywords: ['apparel manufacturer', 'clothing factory', 'Pakistan garments', 'B2B clothing', 'custom uniforms', 'Sialkot manufacturer'],
  themeColor: '#D01010',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://goosi-industry.vercel.app'),
  openGraph: {
    type: 'website',
    siteName: 'Goosi Industry',
    title: 'Goosi Industry — Premium Apparel Manufacturer',
    description: "Pakistan&apos;s leading apparel manufacturer and global exporter.",
    images: [{ url: '/logo.jpg', width: 800, height: 600 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${jakarta.variable} bg-brand-cream text-brand-charcoal antialiased`}>
        <AuthProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1A1A1A',
                color: '#FAFAFA',
                borderRadius: 0,
                fontSize: '0.875rem',
                fontFamily: 'var(--font-jakarta)',
              },
              success: { iconTheme: { primary: '#D01010', secondary: '#FAFAFA' } },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
