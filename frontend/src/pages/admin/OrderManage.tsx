import { useEffect, useState } from 'react';
import { orderApi } from '../../api/order';
import type { Order } from '../../types';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { OrderTable } from '../../components/admin/OrderTable';
import { Spinner } from '../../components/ui/Spinner';

const STATUS_FILTERS: { value: string; label: string }[] = [
  { value: '', label: '전체' },
  { value: 'pending', label: '접수 대기' },
  { value: 'confirmed', label: '주문 확인' },
  { value: 'ready', label: '픽업 준비' },
  { value: 'completed', label: '픽업 완료' },
  { value: 'cancelled', label: '취소됨' },
];

export function AdminOrderManage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const load = () => {
    setLoading(true);
    orderApi.adminList({
      ...(statusFilter ? { status: statusFilter } : {}),
      ...(dateFilter ? { date: dateFilter } : {}),
    }).then(setOrders).finally(() => setLoading(false));
  };

  useEffect(load, [statusFilter, dateFilter]);

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">주문 관리</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <div className="flex gap-1">
          {STATUS_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setStatusFilter(value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === value ? 'bg-amber-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-amber-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <OrderTable orders={orders} onRefresh={load} />
        </div>
      )}
    </AdminLayout>
  );
}
