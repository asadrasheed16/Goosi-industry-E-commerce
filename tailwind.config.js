/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          // ── PRIMARY (from logo) ──────────────────────────
          red:      '#D01010',
          'red-d':  '#A80D0D',
          'red-l':  '#FFF0F0',
          'red-m':  '#FFD5D5',
          // ── DARK (from logo) ─────────────────────────────
          black:    '#1A1A1A',
          'black-2':'#2A2A2A',
          charcoal: '#1A1A1A',   // alias → same as black
          slate:    '#3A3A3A',
          'black-3':'#3A3A3A',
          // ── NEUTRALS ─────────────────────────────────────
          cream:    '#FAFAFA',   // page background
          white:    '#FFFFFF',
          sand:     '#F3F3F3',   // card / hover backgrounds
          pale:     '#E2E2E2',   // borders
          clay:     '#C0C0C0',   // muted borders
          light:    '#9A9A9A',   // light text / placeholders
          mid:      '#6B6B6B',   // secondary text
        },
      },
      scale: { '108': '1.08' },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'marquee':  'marquee 28s linear infinite',
        'fade-up':  'fadeUp .6s ease both',
        'fade-in':  'fadeIn .4s ease both',
        'shimmer':  'shimmer 1.5s infinite',
        'pulse-red':'pulseRed 2s ease-in-out infinite',
        'float':    'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee:  { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        fadeUp:   { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'none' } },
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        shimmer:  { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
        pulseRed: { '0%,100%': { boxShadow: '0 0 0 0 rgba(208,16,16,0.3)' }, '50%': { boxShadow: '0 0 0 8px rgba(208,16,16,0)' } },
        float:    { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
};
