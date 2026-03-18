// components/shared/GoosiLogo.tsx
// Goosi Industry Logo — Red #D01010 · Black #1A1A1A
'use client';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const RED   = '#D01010';
const BLACK = '#1A1A1A';
const WHITE = '#FFFFFF';

interface Props {
  variant?: 'full' | 'mark' | 'wordmark';
  className?: string;
  dark?: boolean;
  href?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

// ─── SVG Logo Mark: GI orbital swoosh ───────────────────────────
function LogoMark({ dark = false, size = 'md' }: { dark?: boolean; size?: string }) {
  const px = { sm: 28, md: 40, lg: 56, xl: 72 }[size] ?? 40;
  const stroke = dark ? WHITE : BLACK;

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Goosi Industry mark"
    >
      {/* ── Orbital ring ── */}
      <ellipse
        cx="60" cy="68" rx="52" ry="28"
        stroke={stroke} strokeWidth="5.5" fill="none"
        transform="rotate(-18 60 68)"
        strokeLinecap="round"
      />
      {/* ── Lower swoosh ── */}
      <path
        d="M 14 88 Q 60 108 106 76"
        stroke={stroke} strokeWidth="5" fill="none" strokeLinecap="round"
      />

      {/* ── G letter ── */}
      {/* Arc of G */}
      <path
        d="M 55 34 A 28 28 0 1 0 55 86 L 55 70 L 42 70"
        stroke={RED} strokeWidth="9" fill="none"
        strokeLinecap="round" strokeLinejoin="round"
      />

      {/* ── i stem ── */}
      <rect x="68" y="50" width="9" height="36" rx="4" fill={RED} />
      {/* ── i dot ── */}
      <circle cx="72.5" cy="36" r="7" fill={stroke} />
    </svg>
  );
}

// ─── Text wordmark ───────────────────────────────────────────────
function Wordmark({ dark = false, size = 'md' }: { dark?: boolean; size?: string }) {
  const goosi = { sm: 'text-base', md: 'text-xl', lg: 'text-2xl', xl: 'text-3xl' }[size] ?? 'text-xl';
  const industry = { sm: 'text-[8px]', md: 'text-[10px]', lg: 'text-xs', xl: 'text-sm' }[size] ?? 'text-[10px]';

  return (
    <div className="flex flex-col leading-none select-none">
      <span
        className={cn('font-black tracking-tight leading-none', goosi)}
        style={{ color: RED, fontFamily: 'var(--font-jakarta, system-ui, sans-serif)' }}
      >
        GOOSI
      </span>
      <span
        className={cn('font-bold tracking-[0.22em] uppercase mt-0.5', industry)}
        style={{ color: dark ? 'rgba(255,255,255,0.85)' : BLACK }}
      >
        INDUSTRY
      </span>
    </div>
  );
}

// ─── Full Logo Component ──────────────────────────────────────────
export function GoosiLogo({
  variant = 'full',
  className,
  dark = false,
  href = '/',
  size = 'md',
}: Props) {
  const inner = (
    <div className={cn('inline-flex items-center gap-2.5 shrink-0', className)}>
      {(variant === 'full' || variant === 'mark') && (
        <LogoMark dark={dark} size={size} />
      )}
      {(variant === 'full' || variant === 'wordmark') && (
        <Wordmark dark={dark} size={size} />
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex hover:opacity-90 transition-opacity" aria-label="Goosi Industry — Home">
        {inner}
      </Link>
    );
  }
  return inner;
}

// ─── Minimal mark only (for favicon / small use) ─────────────────
export function GoosiMark({ dark = false, size = 40 }: { dark?: boolean; size?: number }) {
  const s = size >= 60 ? 'xl' : size >= 48 ? 'lg' : size >= 36 ? 'md' : 'sm';
  return <LogoMark dark={dark} size={s} />;
}

export default GoosiLogo;
