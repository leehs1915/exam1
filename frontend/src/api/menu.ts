import { api } from './client';
import type { MenuItem, MenuCategory } from '../types';

export const menuApi = {
  list: (category?: MenuCategory) =>
    api.get<MenuItem[]>(`/api/menu${category ? `?category=${category}` : ''}`),
  get: (id: number) => api.get<MenuItem>(`/api/menu/${id}`),

  // 관리자
  adminList: () => api.get<MenuItem[]>('/api/admin/menu'),
  create: (data: Omit<MenuItem, 'id' | 'is_available' | 'sort_order' | 'created_at' | 'updated_at'>) =>
    api.post<{ id: number }>('/api/admin/menu', data),
  update: (id: number, data: Partial<MenuItem>) =>
    api.put<{ id: number }>(`/api/admin/menu/${id}`, data),
  remove: (id: number) => api.delete<{ id: number }>(`/api/admin/menu/${id}`),
};
