import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderApi } from '../api/order';
import type { Order } from '../types';
import { OrderStatusBadge } from '../components/ui/Badge';

function Spinner() {
  return (
    <div className="jr-spinner">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#e7e0d8" strokeWidth="4"/>
        <path d="M4 12a8 8 0 018-8" stroke="#b45309" strokeWidth="4" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export function OrderComplete() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderNumber) return;
    orderApi.get(orderNumber)
      .then(setOrder)
      .catch(() => setError('주문 정보를 불러올 수 없습니다.'))
      .finally(() => setLoading(false));
  }, [orderNumber]);

  if (loading) return <Spinner />;

  if (error || !order) {
    return (
      <div className="jr-order-done">
        <div className="jr-order-done__icon">❌</div>
        <h1 className="jr-order-done__title">주문을 찾을 수 없습니다</h1>
        <p className="jr-order-done__sub">{error}</p>
        <Link to="/" className="jr-btn-primary" style={{ marginTop: 24, display: 'inline-flex' }}>홈으로</Link>
      </div>
    );
  }

  const fullAddress = [order.zip_code && `(${order.zip_code})`, order.address, order.address_detail]
    .filter(Boolean).join(' ');

  return (
    <div className="jr-order-done">
      <div className="jr-order-done__icon">📦</div>
      <h1 className="jr-order-done__title">주문이 완료되었습니다!</h1>
      <p className="jr-order-done__sub">확인 후 1~2일 내 발송해드립니다.</p>

      <div className="jr-order-info">
        <div className="jr-order-info__row">
          <span className="jr-order-info__key">주문번호</span>
          <span className="jr-order-info__val" style={{ fontFamily: 'monospace', fontSize: 13 }}>{order.order_number}</span>
        </div>
        <div className="jr-order-info__row">
          <span className="jr-order-info__key">주문 상태</span>
          <OrderStatusBadge status={order.status} />
        </div>
        <div className="jr-order-info__row">
          <span className="jr-order-info__key">수령인</span>
          <span className="jr-order-info__val">{order.recipient_name}</span>
        </div>
        <div className="jr-order-info__row">
          <span className="jr-order-info__key">배송지</span>
          <span className="jr-order-info__val" style={{ textAlign: 'right', fontSize: 13, maxWidth: '60%' }}>{fullAddress}</span>
        </div>
        {order.items?.map((item, i) => (
          <div key={i} className="jr-order-info__row">
            <span className="jr-order-info__key">{item.menu_name} ×{item.quantity}</span>
            <span className="jr-order-info__val">{item.subtotal.toLocaleString()}원</span>
          </div>
        ))}
        <div className="jr-order-info__row">
          <span className="jr-order-info__key">결제 금액</span>
          <span className="jr-order-info__total">{order.total_amount.toLocaleString()}원</span>
        </div>
      </div>

      <div style={{ background: '#fef3c7', borderRadius: 12, padding: '14px 18px', fontSize: 13, color: '#92400e', marginBottom: 24, textAlign: 'left' }}>
        📞 배송 관련 문의: <strong>010-1234-5678</strong>
      </div>

      <Link to="/" className="jr-btn-secondary" style={{ display: 'inline-flex', color: '#92400e' }}>홈으로 돌아가기</Link>
    </div>
  );
}
