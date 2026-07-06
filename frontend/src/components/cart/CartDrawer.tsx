import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/cart';
import { CartItem } from './CartItem';

interface CartDrawerProps { open: boolean; onClose: () => void; }

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, total } = useCartStore();
  const navigate = useNavigate();

  const handleOrder = () => { onClose(); navigate('/order'); };

  return (
    <>
      {open && <div style={{ position: 'fixed', inset: 0, zIndex: 49, background: 'rgba(0,0,0,0.35)' }} onClick={onClose} />}
      <div className={`jr-cart-drawer${open ? '' : ' jr-cart-drawer--closed'}`}>
        <div className="jr-cart-drawer__head">
          장바구니
          <button className="jr-cart-drawer__close" onClick={onClose}>×</button>
        </div>

        <div className="jr-cart-drawer__body">
          {items.length === 0 ? (
            <div className="jr-empty" style={{ marginTop: 24 }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🛒</div>
              <div className="jr-empty__title">장바구니가 비어있습니다</div>
              <div className="jr-empty__sub">메뉴에서 빵을 담아주세요.</div>
            </div>
          ) : (
            items.map((item) => <CartItem key={item.menuItem.id} item={item} />)
          )}
        </div>

        {items.length > 0 && (
          <div className="jr-cart-drawer__foot">
            <div className="jr-cart-total">
              <span>합계</span>
              <span className="jr-cart-total__price">{total().toLocaleString()}원</span>
            </div>
            <button className="jr-btn-primary" style={{ width: '100%', justifyContent: 'center', height: 46, fontSize: 15 }} onClick={handleOrder}>
              주문하기
            </button>
          </div>
        )}
      </div>
    </>
  );
}
