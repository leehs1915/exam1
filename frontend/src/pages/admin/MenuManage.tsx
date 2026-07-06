import { useEffect, useState } from 'react';
import { menuApi } from '../../api/menu';
import type { MenuItem } from '../../types';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { MenuEditor } from '../../components/admin/MenuEditor';
import { Button } from '../../components/ui/Button';
import { CategoryBadge } from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Spinner';

export function AdminMenuManage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<MenuItem | null | undefined>(undefined);

  const load = () => {
    setLoading(true);
    menuApi.adminList().then(setItems).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`"${name}"을 삭제하시겠습니까?`)) return;
    await menuApi.remove(id);
    load();
  };

  const handleToggle = async (item: MenuItem) => {
    await menuApi.update(item.id, { is_available: item.is_available ? 0 : 1 });
    load();
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">메뉴 관리</h1>
        <Button onClick={() => setEditing(null)}>+ 메뉴 추가</Button>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                {['상품명', '카테고리', '가격', '판매상태', '순서', '관리'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item) => (
                <tr key={item.id} className={`hover:bg-gray-50 ${!item.is_available ? 'opacity-50' : ''}`}>
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3"><CategoryBadge category={item.category} /></td>
                  <td className="px-4 py-3">{item.price.toLocaleString()}원</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleToggle(item)}
                      className={`text-xs px-2 py-0.5 rounded border ${item.is_available ? 'border-green-400 text-green-700' : 'border-gray-300 text-gray-400'}`}
                    >
                      {item.is_available ? '판매 중' : '숨김'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-gray-400">{item.sort_order}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => setEditing(item)}>수정</Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(item.id, item.name)}>삭제</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <MenuEditor
        item={editing}
        open={editing !== undefined}
        onClose={() => setEditing(undefined)}
        onSaved={load}
      />
    </AdminLayout>
  );
}
