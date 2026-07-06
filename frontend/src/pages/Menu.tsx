import { useEffect, useMemo, useState } from 'react';
import { menuApi } from '../api/menu';
import type { MenuItem, MenuCategory } from '../types';
import { MenuFilter } from '../components/menu/MenuFilter';
import { MenuCard } from '../components/menu/MenuCard';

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

export function MenuPage() {
  const [allItems, setAllItems] = useState<MenuItem[]>([]);
  const [category, setCategory] = useState<MenuCategory | 'all'>('all');
  const [sort, setSort] = useState<'default' | 'price_asc' | 'price_desc'>('default');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    menuApi.list().then(setAllItems).finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: allItems.length };
    for (const item of allItems) c[item.category] = (c[item.category] ?? 0) + 1;
    return c;
  }, [allItems]);

  const filtered = useMemo(() => {
    let list = category === 'all' ? allItems : allItems.filter((i) => i.category === category);
    if (sort === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [allItems, category, sort]);

  return (
    <div className="jr-layout">
      {/* 왼쪽 카테고리 사이드바 */}
      <aside className="jr-aside-left">
        <MenuFilter selected={category} onChange={setCategory} counts={counts} />
        <div className="jr-promo" style={{ marginTop: 14 }}>
          <div className="jr-promo__label">매일 아침 직접 굽는</div>
          <div className="jr-promo__row">
            <div>
              <div className="jr-promo__num">🍞</div>
              <div className="jr-promo__cap">대추빵</div>
            </div>
            <div>
              <div className="jr-promo__num">신선</div>
              <div className="jr-promo__cap">당일 제조</div>
            </div>
          </div>
        </div>
      </aside>

      {/* 메인 영역 */}
      <main className="jr-main">
        <div className="jr-feed-head">
          <div>
            <h1 className="jr-feed-title">
              {category === 'all' ? '전체 메뉴' :
               category === 'bread' ? '기본 대추빵' :
               category === 'seasonal' ? '계절 한정' : '선물세트'}
            </h1>
            <p className="jr-feed-sub">{filtered.length}가지 메뉴</p>
          </div>
          <div className="jr-sort">
            <button
              className={`jr-sort__tab${sort === 'default' ? ' jr-sort__tab--active' : ''}`}
              onClick={() => setSort('default')}
            >기본순</button>
            <button
              className={`jr-sort__tab${sort === 'price_asc' ? ' jr-sort__tab--active' : ''}`}
              onClick={() => setSort('price_asc')}
            >낮은 가격</button>
            <button
              className={`jr-sort__tab${sort === 'price_desc' ? ' jr-sort__tab--active' : ''}`}
              onClick={() => setSort('price_desc')}
            >높은 가격</button>
          </div>
        </div>

        {loading ? (
          <Spinner />
        ) : filtered.length === 0 ? (
          <div className="jr-empty">
            <div className="jr-empty__title">🍞 메뉴가 없습니다</div>
            <div className="jr-empty__sub">다른 카테고리를 선택해보세요.</div>
          </div>
        ) : (
          <div className="jr-menu-grid">
            {filtered.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        )}
      </main>
    </div>
  );
}
