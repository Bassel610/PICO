import { Navigate, createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout';
import RequireAdmin from '@/components/auth/RequireAdmin';
import AdminShell from '@/components/admin/AdminShell';

import Home from '@/pages/Home';
import Products from '@/pages/Products';
import ProductDetail from '@/pages/ProductDetail';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import Wishlist from '@/pages/Wishlist';
import Profile from '@/pages/Profile';
import OrderHistory from '@/pages/OrderHistory';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';

import Dashboard from '@/pages/admin/Dashboard';
import AdminProducts from '@/pages/admin/Products';
import Categories from '@/pages/admin/Categories';
import AdminOrders from '@/pages/admin/Orders';
import Users from '@/pages/admin/Users';
import SiteContent from '@/pages/admin/SiteContent';

const adminGuard = (
  <RequireAdmin>
    <AdminShell />
  </RequireAdmin>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <ProductDetail /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'wishlist', element: <Wishlist /> },
      { path: 'profile', element: <Profile /> },
      { path: 'orders', element: <OrderHistory /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
    ],
  },
  {
    path: '/admin',
    element: adminGuard,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'products', element: <AdminProducts /> },
      { path: 'categories', element: <Categories /> },
      { path: 'orders', element: <AdminOrders /> },
      { path: 'users', element: <Users /> },
      { path: 'site-content', element: <SiteContent /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export default router;
