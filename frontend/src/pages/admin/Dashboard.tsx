import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderApi } from '../../api/order';
import type { Order } from '../../types';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Spinner';

export function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    orderApi.adminList({ date: today }).then(setOrders).finally(() => setLoading(false));
  }, []);

  const pending = orders.filter((o) => o.status === 'pending').length;
  const confirmed = orders.filter((o) => o.status === 'confirmed' || o.status === 'ready').length;

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-gray-800 mb-8">대시보드</h1>

      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: '오늘 주문 수', value: orders.length, color: 'text-blue-600' },
          { label: '접수 대기', value: pending, color: 'text-yellow-600' },
          { label: '준비 중', value: confirmed, color: 'text-green-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-sm text-gray-500 mb-1">{label}</p>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-gray-700 mb-4">오늘 주문 현황</h2>
      {loading ? <Spinner /> : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {orders.length === 0 ? (
            <p className="text-center py-10 text-gray-400">오늘 주문이 없습니다.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  {['주문번호', '고객명', '배송지', '금액', '상태'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs">{o.order_number}</td>
                    <td className="px-4 py-3">{o.customer_name}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{o.address}</td>
                    <td className="px-4 py-3">{o.total_amount.toLocaleString()}원</td>
                    <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      <div className="mt-4">
        <Link to="/admin/orders" className="text-sm text-amber-700 hover:underline">전체 주문 관리 →</Link>
      </div>
    </AdminLayout>
  );
}
