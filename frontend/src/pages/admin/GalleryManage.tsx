import { useEffect, useState } from 'react';
import { galleryApi } from '../../api/gallery';
import { api } from '../../api/client';
import type { GalleryImage } from '../../types';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';

export function AdminGalleryManage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [pendingTitle, setPendingTitle] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    galleryApi.adminList().then(setImages).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSave = async () => {
    if (!pendingKey) return;
    setSaving(true);
    try {
      await galleryApi.create({ image_key: pendingKey, title: pendingTitle || undefined });
      setPendingKey(null);
      setPendingTitle('');
      load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('이미지를 삭제하시겠습니까?')) return;
    await galleryApi.remove(id);
    load();
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">갤러리 관리</h1>

      {/* 업로드 영역 */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <h2 className="text-base font-semibold text-gray-700 mb-3">이미지 업로드</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <ImageUploader folder="gallery" onUploaded={(key) => setPendingKey(key)} />
          {pendingKey && (
            <div className="space-y-3">
              <img src={api.imageUrl(pendingKey)} alt="업로드 미리보기" className="h-40 w-full object-cover rounded-lg" />
              <input
                type="text"
                placeholder="이미지 제목 (선택)"
                value={pendingTitle}
                onChange={(e) => setPendingTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <div className="flex gap-2">
                <Button onClick={handleSave} loading={saving} className="flex-1">갤러리에 추가</Button>
                <Button variant="ghost" onClick={() => setPendingKey(null)} className="flex-1">취소</Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 갤러리 목록 */}
      {loading ? <Spinner /> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="relative group">
              <img
                src={api.imageUrl(img.image_key)}
                alt={img.title ?? '갤러리 이미지'}
                className="w-full aspect-square object-cover rounded-xl"
                loading="lazy"
              />
              {img.title && (
                <p className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs px-2 py-1 rounded-b-xl truncate">
                  {img.title}
                </p>
              )}
              <button
                onClick={() => handleDelete(img.id)}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity"
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
