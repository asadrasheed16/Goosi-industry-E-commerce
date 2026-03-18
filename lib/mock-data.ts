// lib/mock-data.ts
import { Category, Product, Order, BulkInquiry } from '@/types';

export const CATEGORIES: Category[] = [
  { id: 'cat-1', name: "Men's Wear", slug: 'mens-wear', description: 'Premium quality shirts, trousers, hoodies, jackets and more for men.', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=800&q=80&fit=crop', sort_order: 1, active: true, product_count: 8 },
  { id: 'cat-2', name: "Women's Wear", slug: 'womens-wear', description: 'Elegant and contemporary clothing for women. Tops, dresses, kameez and more.', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80&fit=crop', sort_order: 2, active: true, product_count: 7 },
  { id: 'cat-3', name: "Kids' Wear", slug: 'kids-wear', description: 'Comfortable, durable and fun clothing for children of all ages.', image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80&fit=crop', sort_order: 3, active: true, product_count: 5 },
  { id: 'cat-4', name: 'Sportswear', slug: 'sportswear', description: 'High-performance activewear and athletic clothing for all sports.', image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80&fit=crop', sort_order: 4, active: true, product_count: 6 },
  { id: 'cat-5', name: 'Corporate Uniforms', slug: 'corporate-uniforms', description: 'Professional uniforms and workwear for corporate clients and hospitality.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&fit=crop', sort_order: 5, active: true, product_count: 4 },
  { id: 'cat-6', name: 'Custom & OEM', slug: 'custom-oem', description: 'Full custom manufacturing with your branding, labels and specifications.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&fit=crop', sort_order: 6, active: true, product_count: 3 },
];

export const PRODUCTS: Product[] = [
  // MEN'S WEAR
  {
    id: 'prod-1', name: 'Classic Oxford Button-Down Shirt', slug: 'classic-oxford-button-down-shirt',
    description: 'A timeless Oxford button-down shirt crafted from premium 100% combed cotton. The perfect blend of structure and comfort, suitable for both formal and smart-casual occasions.',
    details: 'Each shirt is individually cut and sewn for precise fit. Features reinforced collar stays, mother-of-pearl buttons, and double stitching on all seams for durability.',
    category_id: 'cat-1',
    fabric: '100% Combed Cotton Oxford Weave', gsm: 140, care_instructions: 'Machine wash cold, tumble dry low, iron on medium',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Light Blue', hex: '#A8C5DA' }, { name: 'Navy', hex: '#1B2A47' }, { name: 'Grey Stripe', hex: '#9CA3AF' }],
    moq: 50, price: 1200, compare_price: 1600,
    bulk_tiers: [{ min_qty: 50, max_qty: 99, price: 1200, label: '50-99 pcs' }, { min_qty: 100, max_qty: 499, price: 1050, label: '100-499 pcs' }, { min_qty: 500, price: 900, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1563630423918-b58bdb449b6f?w=800&q=80&fit=crop'],
    tags: ['shirt', 'oxford', 'formal', 'men'], featured: true, active: true, sku: 'GI-MS-001', stock: 500, rating: 4.8, review_count: 124, created_at: '2024-01-15T00:00:00Z'
  },
  {
    id: 'prod-2', name: 'Premium Polo Shirt — Piqué Knit', slug: 'premium-polo-shirt-pique-knit',
    description: 'Crafted from fine piqué cotton, this polo shirt offers superior breathability and structure. A wardrobe staple for casual and smart-casual wear.',
    details: 'Two-button placket, ribbed collar and cuffs, side vents. Available with custom embroidery on chest.',
    category_id: 'cat-1', fabric: '100% Piqué Cotton', gsm: 220,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#1C1C1E' }, { name: 'Navy', hex: '#1B2A47' }, { name: 'Forest Green', hex: '#2D6A4F' }, { name: 'Burgundy', hex: '#6B1A1A' }],
    moq: 100, price: 950, compare_price: 1200,
    bulk_tiers: [{ min_qty: 100, max_qty: 499, price: 950, label: '100-499 pcs' }, { min_qty: 500, max_qty: 999, price: 820, label: '500-999 pcs' }, { min_qty: 1000, price: 700, label: '1000+ pcs' }],
    images: ['https://images.unsplash.com/photo-1625910513291-fd7b2a5ac79e?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80&fit=crop'],
    tags: ['polo', 'casual', 'men', 'embroidery'], featured: true, active: true, sku: 'GI-MS-002', stock: 800, rating: 4.7, review_count: 89, created_at: '2024-01-20T00:00:00Z'
  },
  {
    id: 'prod-3', name: 'Heavyweight Fleece Hoodie', slug: 'heavyweight-fleece-hoodie',
    description: 'A seriously warm, heavyweight fleece hoodie built for cold climates. French terry interior with brushed fleece finish for maximum softness.',
    details: 'Kangaroo pocket, ribbed cuffs and hem, YKK zipper on zip-up variants. Double-lined hood.',
    category_id: 'cat-1', fabric: '80% Cotton / 20% Polyester French Terry', gsm: 380,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'], colors: [{ name: 'Charcoal', hex: '#3A3A3C' }, { name: 'Black', hex: '#1C1C1E' }, { name: 'Cream', hex: '#FAF9F6' }, { name: 'Slate Blue', hex: '#64748B' }, { name: 'Olive', hex: '#6B7C5B' }],
    moq: 50, price: 2200, compare_price: 2800,
    bulk_tiers: [{ min_qty: 50, max_qty: 199, price: 2200, label: '50-199 pcs' }, { min_qty: 200, max_qty: 499, price: 1900, label: '200-499 pcs' }, { min_qty: 500, price: 1650, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1542257166-a8d8c6cc6fe9?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=80&fit=crop'],
    tags: ['hoodie', 'fleece', 'winter', 'men'], featured: false, active: true, sku: 'GI-MS-003', stock: 300, rating: 4.9, review_count: 156, created_at: '2024-02-01T00:00:00Z'
  },
  {
    id: 'prod-4', name: "Men's Chino Trousers", slug: 'mens-chino-trousers',
    description: 'Tailored chino trousers in premium stretch cotton. Clean lines, a slim-tapered fit and versatile colors make these the go-to for any occasion.',
    details: 'Side pockets, back welt pockets, belt loops. Stretch fabric allows full range of motion.',
    category_id: 'cat-1', fabric: '97% Cotton / 3% Elastane Chino', gsm: 260,
    sizes: ['28', '30', '32', '34', '36', '38', '40'], colors: [{ name: 'Khaki', hex: '#C2A882' }, { name: 'Navy', hex: '#1B2A47' }, { name: 'Olive', hex: '#6B7C5B' }, { name: 'Black', hex: '#1C1C1E' }],
    moq: 50, price: 1800,
    bulk_tiers: [{ min_qty: 50, max_qty: 199, price: 1800, label: '50-199 pcs' }, { min_qty: 200, price: 1500, label: '200+ pcs' }],
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80&fit=crop'],
    tags: ['trousers', 'chino', 'men', 'formal'], featured: false, active: true, sku: 'GI-MS-004', stock: 400, rating: 4.6, review_count: 67, created_at: '2024-02-10T00:00:00Z'
  },
  // WOMEN'S WEAR
  {
    id: 'prod-5', name: "Women's Linen Blend Kurta", slug: 'womens-linen-blend-kurta',
    description: 'A contemporary take on the classic South Asian kurta, crafted in a breathable linen-cotton blend. Perfect for warm climates and both formal and casual settings.',
    details: 'Straight cut, V-neck with embroidered details, three-quarter sleeves. Available in regular and plus sizes.',
    category_id: 'cat-2', fabric: '55% Linen / 45% Cotton', gsm: 180,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'], colors: [{ name: 'Ivory', hex: '#FFFFF0' }, { name: 'Dusty Rose', hex: '#DCAE96' }, { name: 'Sage Green', hex: '#87A880' }, { name: 'Sky Blue', hex: '#87CEEB' }, { name: 'Taupe', hex: '#B8AC9E' }],
    moq: 50, price: 1500, compare_price: 2000,
    bulk_tiers: [{ min_qty: 50, max_qty: 199, price: 1500, label: '50-199 pcs' }, { min_qty: 200, max_qty: 499, price: 1300, label: '200-499 pcs' }, { min_qty: 500, price: 1100, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4b4e5e?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80&fit=crop'],
    tags: ['kurta', 'women', 'ethnic', 'linen'], featured: true, active: true, sku: 'GI-WS-001', stock: 350, rating: 4.8, review_count: 112, created_at: '2024-01-25T00:00:00Z'
  },
  {
    id: 'prod-6', name: "Women's High-Neck Sweatshirt", slug: 'womens-high-neck-sweatshirt',
    description: 'A cropped high-neck sweatshirt in premium French terry. Oversized fit, clean minimal aesthetic — the essential layering piece.',
    details: 'Ribbed neck, cuffs and hem. Drop shoulders. Available with custom screen print or embroidery.',
    category_id: 'cat-2', fabric: '80% Cotton / 20% Polyester French Terry', gsm: 320,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], colors: [{ name: 'Off White', hex: '#FAF9F6' }, { name: 'Blush', hex: '#E8B4B8' }, { name: 'Stone', hex: '#C9C0B3' }, { name: 'Charcoal', hex: '#3A3A3C' }],
    moq: 100, price: 1800,
    bulk_tiers: [{ min_qty: 100, max_qty: 499, price: 1800, label: '100-499 pcs' }, { min_qty: 500, price: 1500, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80&fit=crop'],
    tags: ['sweatshirt', 'women', 'casual', 'oversized'], featured: true, active: true, sku: 'GI-WS-002', stock: 250, rating: 4.7, review_count: 78, created_at: '2024-02-05T00:00:00Z'
  },
  {
    id: 'prod-7', name: 'Prayer & Modest Abaya', slug: 'prayer-modest-abaya',
    description: 'A graceful full-length abaya crafted in premium crepe fabric. Flowing silhouette, open-front design with subtle embroidery at cuffs.',
    details: 'Full length, open front, 3/4 or full sleeves available. Custom embroidery and monogramming available.',
    category_id: 'cat-2', fabric: 'Premium Polyester Crepe', gsm: 130,
    sizes: ['54"', '56"', '58"', '60"', '62"', '64"'], colors: [{ name: 'Black', hex: '#1C1C1E' }, { name: 'Navy', hex: '#1B2A47' }, { name: 'Dark Grey', hex: '#374151' }, { name: 'Deep Brown', hex: '#3D1E0B' }],
    moq: 50, price: 2800,
    bulk_tiers: [{ min_qty: 50, max_qty: 199, price: 2800, label: '50-199 pcs' }, { min_qty: 200, price: 2400, label: '200+ pcs' }],
    images: ['https://images.unsplash.com/photo-1622559504906-9c8a46f6b13c?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1614786269829-d24616faf56d?w=800&q=80&fit=crop'],
    tags: ['abaya', 'modest', 'women', 'islamic'], featured: false, active: true, sku: 'GI-WS-003', stock: 200, rating: 4.9, review_count: 93, created_at: '2024-02-15T00:00:00Z'
  },
  // KIDS' WEAR
  {
    id: 'prod-8', name: "Kids' Organic Cotton Tee", slug: 'kids-organic-cotton-tee',
    description: 'Soft, safe and sustainable — this organic cotton tee is perfect for active kids. Free from harsh chemicals, gentle on sensitive skin.',
    details: 'GOTS certified organic cotton. Rib neck, taped shoulders. Durable enough for daily wear.',
    category_id: 'cat-3', fabric: '100% Organic Combed Cotton', gsm: 160,
    sizes: ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'], colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Yellow', hex: '#FCD34D' }, { name: 'Sky Blue', hex: '#87CEEB' }, { name: 'Coral', hex: '#F08080' }, { name: 'Mint', hex: '#98D8C8' }],
    moq: 100, price: 700,
    bulk_tiers: [{ min_qty: 100, max_qty: 499, price: 700, label: '100-499 pcs' }, { min_qty: 500, price: 580, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1519278409-1f56ab241a07?w=800&q=80&fit=crop'],
    tags: ['kids', 'organic', 'tshirt', 'children'], featured: false, active: true, sku: 'GI-KS-001', stock: 1000, rating: 4.8, review_count: 145, created_at: '2024-01-30T00:00:00Z'
  },
  {
    id: 'prod-9', name: "Children's Tracksuit Set", slug: 'childrens-tracksuit-set',
    description: 'A complete tracksuit set — fleece jacket and jogger pants — for active children. Elastic waistband, kangaroo pockets and ribbed cuffs.',
    details: 'Set includes jacket and pants. Zipper closure on jacket. Contrast color panels available.',
    category_id: 'cat-3', fabric: '65% Cotton / 35% Polyester Fleece', gsm: 280,
    sizes: ['3-4Y', '4-5Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'], colors: [{ name: 'Navy/White', hex: '#1B2A47' }, { name: 'Black/Grey', hex: '#1C1C1E' }, { name: 'Red/Black', hex: '#DC2626' }],
    moq: 50, price: 1600,
    bulk_tiers: [{ min_qty: 50, max_qty: 199, price: 1600, label: '50-199 sets' }, { min_qty: 200, price: 1350, label: '200+ sets' }],
    images: ['https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80&fit=crop'],
    tags: ['tracksuit', 'kids', 'sportswear', 'set'], featured: true, active: true, sku: 'GI-KS-002', stock: 300, rating: 4.6, review_count: 52, created_at: '2024-02-20T00:00:00Z'
  },
  // SPORTSWEAR
  {
    id: 'prod-10', name: 'Dry-Fit Performance T-Shirt', slug: 'dry-fit-performance-tshirt',
    description: 'Engineered for peak performance. Quick-dry, moisture-wicking fabric keeps you cool during intense workouts. Flatlock seams prevent chafing.',
    details: 'Raglan sleeves for unrestricted movement. UPF 30+ sun protection. Mesh panels for ventilation.',
    category_id: 'cat-4', fabric: '100% Polyester Dry-Fit', gsm: 145,
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'], colors: [{ name: 'Black', hex: '#1C1C1E' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Royal Blue', hex: '#2563EB' }, { name: 'Red', hex: '#DC2626' }, { name: 'Volt Green', hex: '#84CC16' }],
    moq: 100, price: 850, compare_price: 1100,
    bulk_tiers: [{ min_qty: 100, max_qty: 499, price: 850, label: '100-499 pcs' }, { min_qty: 500, max_qty: 999, price: 720, label: '500-999 pcs' }, { min_qty: 1000, price: 600, label: '1000+ pcs' }],
    images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80&fit=crop'],
    tags: ['sportswear', 'dry-fit', 'performance', 'gym'], featured: true, active: true, sku: 'GI-SW-001', stock: 1200, rating: 4.8, review_count: 210, created_at: '2024-01-10T00:00:00Z'
  },
  {
    id: 'prod-11', name: 'Compression Leggings — Supplex', slug: 'compression-leggings-supplex',
    description: 'High-performance compression leggings in premium Supplex fabric. Four-way stretch, moisture-wicking and shape-retaining.',
    details: 'High waist design, flat seams, hidden waistband pocket. Squat-proof fabric tested.',
    category_id: 'cat-4', fabric: '75% Nylon / 25% Spandex Supplex', gsm: 220,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], colors: [{ name: 'Black', hex: '#1C1C1E' }, { name: 'Charcoal', hex: '#3A3A3C' }, { name: 'Navy', hex: '#1B2A47' }, { name: 'Deep Plum', hex: '#581C87' }],
    moq: 100, price: 2200,
    bulk_tiers: [{ min_qty: 100, max_qty: 499, price: 2200, label: '100-499 pcs' }, { min_qty: 500, price: 1900, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80&fit=crop'],
    tags: ['leggings', 'compression', 'women', 'yoga'], featured: false, active: true, sku: 'GI-SW-002', stock: 400, rating: 4.7, review_count: 98, created_at: '2024-02-12T00:00:00Z'
  },
  // CORPORATE UNIFORMS
  {
    id: 'prod-12', name: 'Corporate Polo Uniform Set', slug: 'corporate-polo-uniform-set',
    description: 'Professional corporate polo shirt designed for team uniforms. Premium piqué cotton with custom embroidery options. Durable, presentable and comfortable for all-day wear.',
    details: 'Available with chest embroidery, sleeve print or full custom design. Matching trousers and jackets available.',
    category_id: 'cat-5', fabric: '100% Piqué Cotton', gsm: 240,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'], colors: [{ name: 'Custom', hex: '#B8973E' }, { name: 'Navy', hex: '#1B2A47' }, { name: 'Royal Blue', hex: '#2563EB' }, { name: 'White', hex: '#FFFFFF' }, { name: 'Black', hex: '#1C1C1E' }],
    moq: 50, price: 1100,
    bulk_tiers: [{ min_qty: 50, max_qty: 199, price: 1100, label: '50-199 pcs' }, { min_qty: 200, max_qty: 499, price: 950, label: '200-499 pcs' }, { min_qty: 500, price: 800, label: '500+ pcs' }],
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&fit=crop', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80&fit=crop'],
    tags: ['uniform', 'corporate', 'polo', 'custom'], featured: true, active: true, sku: 'GI-CU-001', stock: 600, rating: 4.9, review_count: 87, created_at: '2024-01-05T00:00:00Z'
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2024-001', user_id: 'usr-1',
    profile: { id: 'usr-1', email: 'ahmed@fashionco.ae', name: 'Ahmed Al-Rasheed', phone: '+971501234567', company: 'Fashion Co Dubai', country: 'UAE', role: 'user', created_at: '2024-01-01T00:00:00Z' },
    items: [{ id: 'oi-1', order_id: 'ORD-2024-001', product_id: 'prod-1', quantity: 200, size: 'L', color: 'White', price: 1050 }],
    subtotal: 210000, shipping_cost: 0, discount: 0, total: 210000,
    status: 'delivered', payment_method: 'wire_transfer', payment_status: 'paid',
    shipping_address: { name: 'Ahmed Al-Rasheed', company: 'Fashion Co Dubai', email: 'ahmed@fashionco.ae', phone: '+971501234567', address: 'Deira, Block 4', city: 'Dubai', country: 'UAE', zip: '12345' },
    created_at: '2024-03-01T00:00:00Z', updated_at: '2024-03-10T00:00:00Z'
  },
  {
    id: 'ORD-2024-002', user_id: 'usr-2',
    profile: { id: 'usr-2', email: 'james@sportswear.uk', name: 'James Mitchell', phone: '+447700123456', company: 'Sportswear UK Ltd', country: 'UK', role: 'user', created_at: '2024-01-15T00:00:00Z' },
    items: [{ id: 'oi-2', order_id: 'ORD-2024-002', product_id: 'prod-10', quantity: 500, size: 'M', color: 'Royal Blue', price: 720 }],
    subtotal: 360000, shipping_cost: 8000, discount: 0, total: 368000,
    status: 'shipped', payment_method: 'wire_transfer', payment_status: 'paid',
    shipping_address: { name: 'James Mitchell', company: 'Sportswear UK Ltd', email: 'james@sportswear.uk', phone: '+447700123456', address: '45 Trade Park', city: 'Manchester', country: 'UK', zip: 'M4 5AB' },
    created_at: '2024-03-05T00:00:00Z', updated_at: '2024-03-12T00:00:00Z'
  },
  {
    id: 'ORD-2024-003', user_id: 'usr-3',
    profile: { id: 'usr-3', email: 'priya@boutique.in', name: 'Priya Sharma', phone: '+919876543210', company: 'Priya Boutique', country: 'India', role: 'user', created_at: '2024-02-01T00:00:00Z' },
    items: [{ id: 'oi-3', order_id: 'ORD-2024-003', product_id: 'prod-5', quantity: 100, size: 'M', color: 'Dusty Rose', price: 1300 }],
    subtotal: 130000, shipping_cost: 5000, discount: 0, total: 135000,
    status: 'processing', payment_method: 'wire_transfer', payment_status: 'paid',
    shipping_address: { name: 'Priya Sharma', email: 'priya@boutique.in', phone: '+919876543210', address: 'MG Road, Sector 5', city: 'Mumbai', country: 'India', zip: '400001' },
    created_at: '2024-03-15T00:00:00Z', updated_at: '2024-03-15T00:00:00Z'
  },
  {
    id: 'ORD-2024-004', user_id: 'usr-4',
    profile: { id: 'usr-4', email: 'carlos@uniforms.us', name: 'Carlos Mendez', company: 'Uniforms USA', country: 'USA', role: 'user', created_at: '2024-02-10T00:00:00Z' },
    items: [{ id: 'oi-4', order_id: 'ORD-2024-004', product_id: 'prod-12', quantity: 250, size: 'XL', color: 'Navy', price: 950 }],
    subtotal: 237500, shipping_cost: 12000, discount: 0, total: 249500,
    status: 'pending', payment_method: 'wire_transfer', payment_status: 'pending',
    shipping_address: { name: 'Carlos Mendez', company: 'Uniforms USA', email: 'carlos@uniforms.us', phone: '+12025551234', address: '789 Commerce Blvd', city: 'Los Angeles', country: 'USA', zip: '90001' },
    created_at: '2024-03-18T00:00:00Z', updated_at: '2024-03-18T00:00:00Z'
  },
];

export const MOCK_INQUIRIES: BulkInquiry[] = [
  { id: 'inq-1', name: 'Ahmed Al-Rasheed', email: 'ahmed@fashionco.ae', company: 'Fashion Co Dubai', phone: '+971501234567', country: 'UAE', product_category: "Men's Wear", quantity: 5000, customization: 'Custom labels, embroidered logo on chest', message: "We are looking for a reliable manufacturer for our Spring 2025 collection. We need premium Oxford shirts and polo shirts with our branding. Quality is our top priority.", status: 'contacted', created_at: '2024-03-10T00:00:00Z' },
  { id: 'inq-2', name: 'Sarah Johnson', email: 'sarah@activelabel.com', company: 'Active Label UK', phone: '+447911234567', country: 'United Kingdom', product_category: 'Sportswear', quantity: 10000, customization: 'Sublimation printing, custom tags and packaging', message: "We are a UK-based activewear brand looking to source our next collection. Interested in dry-fit tees, compression leggings and zip-up jackets. Please send pricing.", status: 'new', created_at: '2024-03-16T00:00:00Z' },
  { id: 'inq-3', name: 'Liu Wei', email: 'liuwei@garments.cn', company: 'Wei Garments', country: 'China', product_category: 'Corporate Uniforms', quantity: 20000, message: "Looking for corporate uniform manufacturing. Polo shirts and formal trousers. Please share your capabilities and minimum lead time.", status: 'new', created_at: '2024-03-17T00:00:00Z' },
  { id: 'inq-4', name: 'Fatima Al-Zaabi', email: 'fatima@modest.ae', company: 'Modest Fashion LLC', phone: '+971551234567', country: 'UAE', product_category: "Women's Wear", quantity: 2000, customization: 'Custom embroidery, branded packaging', message: "We source abayas and modest wear for our retail chain across GCC. Looking for quality manufacturer with fast turnaround.", status: 'quoted', created_at: '2024-03-05T00:00:00Z' },
];
