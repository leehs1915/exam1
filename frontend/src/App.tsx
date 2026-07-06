import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/auth';

import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

import { Home } from './pages/Home';
import { MenuPage } from './pages/Menu';
import { GalleryPage } from './pages/Gallery';
import { OrderPage } from './pages/Order';
import { OrderComplete } from './pages/OrderComplete';
import { LocationPage } from './pages/Location';
import { BrandPage } from './pages/Brand';

import { AdminLogin } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminMenuManage } from './pages/admin/MenuManage';
import { AdminOrderManage } from './pages/admin/OrderManage';
import { AdminGalleryManage } from './pages/admin/GalleryManage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAdmin = useAuthStore((s) => s.isAdmin);
  return isAdmin ? <>{children}</> : <Navigate to="/admin/login" replace />;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 공개 페이지 */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/menu" element={<PublicLayout><MenuPage /></PublicLayout>} />
        <Route path="/gallery" element={<PublicLayout><GalleryPage /></PublicLayout>} />
        <Route path="/order" element={<PublicLayout><OrderPage /></PublicLayout>} />
        <Route path="/order/:orderNumber" element={<PublicLayout><OrderComplete /></PublicLayout>} />
        <Route path="/location" element={<PublicLayout><LocationPage /></PublicLayout>} />
        <Route path="/brand" element={<PublicLayout><BrandPage /></PublicLayout>} />

        {/* 관리자 페이지 */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/menu" element={<ProtectedRoute><AdminMenuManage /></ProtectedRoute>} />
        <Route path="/admin/orders" element={<ProtectedRoute><AdminOrderManage /></ProtectedRoute>} />
        <Route path="/admin/gallery" element={<ProtectedRoute><AdminGalleryManage /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
