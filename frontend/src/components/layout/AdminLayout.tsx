import { NavLink, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuthStore } from '../../store/auth';
import { Button } from '../ui/Button';

const adminNav = [
  { to: '/admin', label: '대시보드', end: true },
  { to: '/admin/menu', label: '메뉴 관리' },
  { to: '/admin/orders', label: '주문 관리' },
  { to: '/admin/gallery', label: '갤러리 관리' },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 bg-amber-900 text-amber-100 flex flex-col">
        <div className="px-6 py-5 text-white font-bold text-lg border-b border-amber-800">
          🍞 관리자
        </div>
        <nav className="flex-1 py-4">
          {adminNav.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `block px-6 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-amber-800 text-white' : 'hover:bg-amber-800/60'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-amber-800">
          <Button variant="ghost" size="sm" className="w-full !text-amber-100 !border-amber-600" onClick={handleLogout}>
            로그아웃
          </Button>
        </div>
      </aside>
      <main className="flex-1 bg-gray-50 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
