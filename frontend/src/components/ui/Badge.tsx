import type { OrderStatus } from '../../types';

const statusMap: Record<OrderStatus, { label: string; className: string }> = {
  pending:   { label: '접수 대기', className: 'jr-status jr-status--pending' },
  confirmed: { label: '주문 확인', className: 'jr-status jr-status--confirmed' },
  ready:     { label: '배송 준비', className: 'jr-status jr-status--ready' },
  completed: { label: '배송 완료', className: 'jr-status jr-status--completed' },
  cancelled: { label: '취소됨',   className: 'jr-status jr-status--cancelled' },
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, className } = statusMap[status] ?? statusMap.pending;
  return <span className={className}>{label}</span>;
}

export function CategoryBadge({ category }: { category: string }) {
  const labels: Record<string, string> = {
    bread: '기본', seasonal: '계절', gift: '선물세트',
  };
  return <span className="jr-tag">{labels[category] ?? category}</span>;
}
