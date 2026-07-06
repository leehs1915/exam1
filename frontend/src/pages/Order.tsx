import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cart';
import { OrderForm } from '../components/order/OrderForm';
import { CartItem } from '../components/cart/CartItem';

export function OrderPage() {
  const { items, total } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="jr-layout--full" style={{ maxWidth: 480, textAlign: 'center', paddingTop: 80 }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
        <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>장바구니가 비어있습니다</h2>
        <p style={{ color: '#8a7e74', marginBottom: 28 }}>메뉴에서 빵을 담아주세요.</p>
        <Link to="/menu" className="jr-btn-primary">메뉴 보러 가기</Link>
      </div>
    );
  }

  return (
    <div className="jr-layout">
      {/* 주문 내역 */}
      <div style={{ flex: '1 1 360px', minWidth: 300 }}>
        <div className="jr-panel">
          <h2 className="jr-panel__title">주문 내역</h2>
          {items.map((item) => <CartItem key={item.menuItem.id} item={item} />)}
          <div style={{ borderTop: '1px solid #f0ebe4', marginTop: 16, paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>합계</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: '#92400e' }}>{total().toLocaleString()}원</span>
          </div>
        </div>
      </div>

      {/* 배송 정보 폼 */}
      <div style={{ flex: '1 1 360px', minWidth: 300 }}>
        <div className="jr-panel">
          <h2 className="jr-panel__title">📦 택배 배송 정보</h2>
          <OrderForm />
        </div>
      </div>
    </div>
  );
}
