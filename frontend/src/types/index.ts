export type MenuCategory = 'bread' | 'seasonal' | 'gift';

export interface MenuItem {
  id: number;
  name: string;
  category: MenuCategory;
  description: string | null;
  price: number;
  image_key: string | null;
  is_available: number;
  sort_order: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';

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
  status: OrderStatus;
  note: string | null;
  created_at: string;
  items?: OrderItemSnapshot[];
}

export interface OrderItemSnapshot {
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
