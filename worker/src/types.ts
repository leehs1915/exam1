export interface Env {
  DB: D1Database;
  IMAGES: R2Bucket | undefined;
  ALLOWED_ORIGINS: string;
  ADMIN_PASSWORD_HASH: string;
  ADMIN_JWT_SECRET: string;
}

export interface MenuItem {
  id: number;
  name: string;
  category: 'bread' | 'seasonal' | 'gift';
  description: string | null;
  price: number;
  image_key: string | null;
  is_available: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  recipient_name: string;
  zip_code: string;
  address: string;
  address_detail: string | null;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';
  note: string | null;
  created_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  menu_item_id: number;
  menu_name: string;
  unit_price: number;
  quantity: number;
  subtotal: number;
}

export interface GalleryImage {
  id: number;
  title: string | null;
  image_key: string;
  sort_order: number;
  is_visible: number;
  created_at: string;
}
