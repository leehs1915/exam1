import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { menuApi } from '../../api/menu';
import { api } from '../../api/client';
import type { MenuItem } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { ImageUploader } from './ImageUploader';

interface MenuEditorProps {
  item?: MenuItem | null;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

type FormValues = {
  name: string;
  category: string;
  description: string;
  price: number;
  sort_order: number;
};

export function MenuEditor({ item, open, onClose, onSaved }: MenuEditorProps) {
  const [imageKey, setImageKey] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();

  useEffect(() => {
    if (open) {
      reset({
        name: item?.name ?? '',
        category: item?.category ?? 'bread',
        description: item?.description ?? '',
        price: item?.price ?? 0,
        sort_order: item?.sort_order ?? 0,
      });
      setImageKey(item?.image_key ?? null);
      setError('');
    }
  }, [open, item, reset]);

  const onSubmit = async (values: FormValues) => {
    setSaving(true);
    setError('');
    try {
      const category = values.category as import('../../types').MenuCategory;
      const price = Number(values.price);
      const image_key = imageKey ?? null;
      if (item) {
        await menuApi.update(item.id, { ...values, category, price, image_key });
      } else {
        await menuApi.create({ ...values, category, price, image_key });
      }
      onSaved();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : '저장에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={item ? '메뉴 수정' : '메뉴 추가'}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">상품명 *</label>
          <input
            {...register('name', { required: '상품명을 입력해주세요.' })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">카테고리</label>
            <select {...register('category')} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">
              <option value="bread">기본 대추빵</option>
              <option value="seasonal">계절 한정</option>
              <option value="gift">선물세트</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">가격 (원) *</label>
            <input
              type="number"
              {...register('price', { required: true, min: { value: 1, message: '가격은 1원 이상이어야 합니다.' } })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
          <textarea
            {...register('description')}
            rows={2}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">상품 이미지</label>
          {imageKey && (
            <div className="mb-2 relative inline-block">
              <img src={api.imageUrl(imageKey)} alt="현재 이미지" className="h-24 rounded object-cover" />
              <button type="button" onClick={() => setImageKey(null)} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">&times;</button>
            </div>
          )}
          <ImageUploader folder="menu" onUploaded={(key) => setImageKey(key)} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">진열 순서</label>
          <input type="number" {...register('sort_order')} className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={saving} className="flex-1">저장</Button>
          <Button type="button" variant="ghost" onClick={onClose} className="flex-1">취소</Button>
        </div>
      </form>
    </Modal>
  );
}
