import { api } from '../../api/client';
import { useCartStore } from '../../store/cart';
import type { MenuItem } from '../../types';
import { CategoryBadge } from '../ui/Badge';

export function MenuCard({ item }: { item: MenuItem }) {
  const add = useCartStore((s) => s.add);

  return (
    <div className="jr-post" onClick={() => add(item)}>
      <div className="jr-post__img">
        {item.image_key ? (
          <img
            src={api.imageUrl(item.image_key)}
            alt={item.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
          />
        ) : (
          <span style={{ fontSize: 48 }}>🍞</span>
        )}
      </div>
      <div className="jr-post__body">
        <div className="jr-badges">
          <CategoryBadge category={item.category} />
        </div>
        <h2 className="jr-post__title">{item.name}</h2>
        {item.description && (
          <p className="jr-post__excerpt line-clamp-2">{item.description}</p>
        )}
        <div className="jr-post__price">{item.price.toLocaleString()}원</div>
        <div className="jr-post__actions">
          <button
            className="jr-add-btn"
            onClick={(e) => { e.stopPropagation(); add(item); }}
          >
            + 장바구니 담기
          </button>
        </div>
      </div>
    </div>
  );
}
