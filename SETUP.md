# Goosi Industry — Apparel Catalog Platform

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

Works immediately with mock data — no Supabase needed to browse the site.

---

## Routes

| Route | Page | Auth |
|-------|------|------|
| `/` | Homepage | Public |
| `/products` | Full catalog + filters | Public |
| `/products/[slug]` | Product detail | Public |
| `/categories/[slug]` | Category page | Public |
| `/about` | About us | Public |
| `/contact` | Contact form | Public |
| `/bulk` | Bulk order inquiry | Public |
| `/cart` | Shopping cart | Public |
| `/checkout` | Checkout | Login required |
| `/auth/login` | Sign in | Guest only |
| `/auth/register` | Register | Guest only |
| `/dashboard` | User overview | Login required |
| `/dashboard/orders` | My orders | Login required |
| `/dashboard/wishlist` | Wishlist | Login required |
| `/dashboard/profile` | Profile settings | Login required |
| `/admin` | Admin dashboard | Admin role |
| `/admin/products` | Product management | Admin role |
| `/admin/products/new` | Add product | Admin role |
| `/admin/orders` | Order management | Admin role |
| `/admin/inquiries` | Bulk inquiries | Admin role |
| `/admin/categories` | Categories | Admin role |
| `/admin/users` | Users | Admin role |

---

## Enable Auth + Database (Supabase)

### Step 1 — Create project
Go to [supabase.com](https://supabase.com) → New project

### Step 2 — Run schema
SQL Editor → paste and run `supabase-schema.sql`

### Step 3 — Add keys to `.env.local`
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

### Step 4 — Create admin user
1. Register at `/auth/register`
2. In Supabase SQL Editor:
```sql
UPDATE profiles SET role = 'admin' WHERE email = 'you@email.com';
```

---

## Deploy to Vercel

```bash
# Push to GitHub first
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USER/goosi-apparel.git
git push -u origin main
```

Then:
1. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
2. Add environment variables (same as `.env.local`)
3. Click Deploy

**After deploy**, update Supabase:
- Authentication → URL Configuration
- Site URL: `https://your-project.vercel.app`
- Redirect URLs: `https://your-project.vercel.app/**`

---

## Design System

| Token | Value |
|-------|-------|
| Display font | Cormorant Garamond (serif) |
| Body font | Plus Jakarta Sans |
| Primary | `#1C1C1E` charcoal |
| Accent | `#B8973E` gold |
| Background | `#FAF9F6` warm cream |
| Admin theme | Dark `#0f0f0f` |

## Tech Stack

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Zustand · Supabase · react-hot-toast
