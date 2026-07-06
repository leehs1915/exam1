import { api } from './client';
import type { Order, CartItem } from '../types';

export interface CreateOrderPayload {
  customer_name: string;
  customer_phone: string;
  recipient_name: string;
  zip_code: string;
  address: string;
  address_detail?: string;
  note?: string;
  items: { menu_item_id: number; quantity: number }[];
}

export const orderApi = {
  create: (payload: CreateOrderPayload) =>
    api.post<{ order_number: string; total_amount: number }>('/api/orders', payload),
  get: (orderNumber: string) => api.get<Order>(`/api/orders/${orderNumber}`),

  adminList: (params?: { status?: string; date?: string }) => {
    const qs = new URLSearchParams(params as Record<string, string>).toString();
    return api.get<Order[]>(`/api/admin/orders${qs ? `?${qs}` : ''}`);
  },
  updateStatus: (id: number, status: string) =>
    api.patch<{ id: number; status: string }>(`/api/admin/orders/${id}/status`, { status }),
};

export function cartToOrderItems(items: CartItem[]) {
  return items.map(({ menuItem, quantity }) => ({
    menu_item_id: menuItem.id,
    quantity,
  }));
}
