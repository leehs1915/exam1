import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCartStore } from '../../store/cart';
import { CartDrawer } from '../cart/CartDrawer';

const navLinks = [
  { to: '/', label: '홈', end: true },
  { to: '/menu', label: '메뉴' },
  { to: '/gallery', label: '갤러리' },
  { to: '/order', label: '주문하기' },
  { to: '/location', label: '찾아오기' },
  { to: '/brand', label: '브랜드 소개' },
];

export function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));

  return (
    <>
      <header className={`jr-header ${mobileOpen ? 'jr-mobile-open' : ''}`}>
        <div className="jr-header__inner">
          <Link to="/" className="jr-logo">
            <span className="jr-logo__mark">🍞</span>
            대추빵 가게
          </Link>

          <nav className="jr-nav jr-desktop-nav">
            {navLinks.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `jr-nav__link${isActive ? ' jr-nav__link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="jr-spacer" />

          <button
            className="jr-cart-btn"
            onClick={() => setCartOpen(true)}
            aria-label="장바구니 열기"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {itemCount > 0 && <span className="jr-cart-badge">{itemCount}</span>}
          </button>

          <button
            className="jr-hamburger"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="메뉴"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {mobileOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>

        <div className="jr-mobile-nav">
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `jr-nav__link${isActive ? ' jr-nav__link--active' : ''}`
              }
              style={{ display: 'block', padding: '10px 12px' }}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
