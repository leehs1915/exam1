import { api } from './client';
import type { GalleryImage } from '../types';

export const galleryApi = {
  list: () => api.get<GalleryImage[]>('/api/gallery'),

  // 공개 등록 (URL 방식)
  register: (data: { title?: string; image_url: string }) =>
    api.post<{ id: number }>('/api/gallery', data),

  // 관리자
  adminList: () => api.get<GalleryImage[]>('/api/admin/gallery'),
  create: (data: { title?: string; image_key: string; sort_order?: number }) =>
    api.post<{ id: number }>('/api/admin/gallery', data),
  remove: (id: number) => api.delete<{ id: number }>(`/api/admin/gallery/${id}`),
};
