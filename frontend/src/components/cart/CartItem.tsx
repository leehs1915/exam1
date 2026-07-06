import { useCartStore } from '../../store/cart';
import type { CartItem as CartItemType } from '../../types';

export function CartItem({ item }: { item: CartItemType }) {
  const { updateQty, remove } = useCartStore();

  return (
    <div className="jr-cart-item">
      <div className="jr-cart-item__info">
        <div className="jr-cart-item__name">{item.menuItem.name}</div>
        <div className="jr-cart-item__price">{item.menuItem.price.toLocaleString()}원</div>
      </div>
      <div className="jr-qty">
        <button className="jr-qty__btn" onClick={() => updateQty(item.menuItem.id, item.quantity - 1)}>−</button>
        <span className="jr-qty__num">{item.quantity}</span>
        <button className="jr-qty__btn" onClick={() => updateQty(item.menuItem.id, item.quantity + 1)}>+</button>
      </div>
      <div className="jr-cart-item__sub">{(item.menuItem.price * item.quantity).toLocaleString()}원</div>
      <button className="jr-del-btn" onClick={() => remove(item.menuItem.id)}>×</button>
    </div>
  );
}
