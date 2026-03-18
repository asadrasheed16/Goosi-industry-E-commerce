// types/index.ts

export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  company?: string;
  country?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  parent_id?: string;
  sort_order: number;
  active: boolean;
  product_count?: number;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface BulkTier {
  min_qty: number;
  max_qty?: number;
  price: number;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  details: string;
  category_id: string;
  category?: Category;
  fabric: string;
  gsm?: number;
  care_instructions?: string;
  sizes: string[];
  colors: ColorOption[];
  moq: number;
  price: number;
  compare_price?: number;
  bulk_tiers: BulkTier[];
  images: string[];
  tags: string[];
  featured: boolean;
  active: boolean;
  sku: string;
  stock: number;
  weight?: number;
  rating: number;
  review_count: number;
  created_at: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product?: Product;
  quantity: number;
  size?: string;
  color?: string;
  price: number;
}

export interface ShippingAddress {
  name: string;
  company?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state?: string;
  country: string;
  zip?: string;
}

export interface Order {
  id: string;
  user_id: string;
  profile?: Profile;
  items: OrderItem[];
  subtotal: number;
  shipping_cost: number;
  discount: number;
  total: number;
  status: OrderStatus;
  payment_method: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  shipping_address: ShippingAddress;
  notes?: string;
  tracking_number?: string;
  created_at: string;
  updated_at: string;
}

export interface CartItem {
  product_id: string;
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

export interface BulkInquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  country: string;
  product_category: string;
  quantity: number;
  customization?: string;
  message: string;
  status: 'new' | 'contacted' | 'quoted' | 'closed';
  created_at: string;
}

export interface FilterOptions {
  category?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  sizes?: string[];
  sort?: 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'popular';
  featured?: boolean;
}

export interface AdminStats {
  total_revenue: number;
  total_orders: number;
  total_products: number;
  total_users: number;
  pending_orders: number;
  new_inquiries: number;
  revenue_change: number;
  orders_change: number;
}
