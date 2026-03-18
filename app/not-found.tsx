import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-brand-cream">
      <div className="text-center px-6">
        <p className="font-display text-8xl font-light text-brand-pale">404</p>
        <h2 className="font-display text-2xl font-light text-brand-charcoal mt-4 mb-2">Page Not Found</h2>
        <p className="text-brand-mid text-sm mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary px-8 py-3">Back to Home</Link>
      </div>
    </div>
  );
}
