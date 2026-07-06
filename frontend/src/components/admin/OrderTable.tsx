import { useState } from 'react';
import { orderApi } from '../../api/order';
import type { Order } from '../../types';
import { OrderStatusBadge } from '../ui/Badge';

const STATUS_OPTIONS = [
  { value: 'confirmed', label: '주문 확인' },
  { value: 'ready',     label: '배송 준비' },
  { value: 'completed', label: '배송 완료' },
  { value: 'cancelled', label: '취소' },
];

export function OrderTable({ orders, onRefresh }: { orders: Order[]; onRefresh: () => void }) {
  const [updating, setUpdating] = useState<number | null>(null);

  const changeStatus = async (id: number, status: string) => {
    setUpdating(id);
    try {
      await orderApi.updateStatus(id, status);
      onRefresh();
    } finally {
      setUpdating(null);
    }
  };

  if (orders.length === 0) {
    return <p className="text-center py-12 text-gray-400">주문이 없습니다.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            {['주문번호', '고객명', '연락처', '배송지', '금액', '상태', '변경'].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-mono text-xs">{order.order_number}</td>
              <td className="px-4 py-3">{order.customer_name}</td>
              <td className="px-4 py-3">{order.customer_phone}</td>
              <td className="px-4 py-3 text-xs" style={{ maxWidth: 200 }}>
                <div>{order.recipient_name}</div>
                <div className="text-gray-400">{order.address}</div>
              </td>
              <td className="px-4 py-3 font-medium">{order.total_amount.toLocaleString()}원</td>
              <td className="px-4 py-3"><OrderStatusBadge status={order.status} /></td>
              <td className="px-4 py-3">
                <select
                  value=""
                  disabled={updating === order.id}
                  onChange={(e) => { if (e.target.value) changeStatus(order.id, e.target.value); }}
                  className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="">변경…</option>
                  {STATUS_OPTIONS.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
