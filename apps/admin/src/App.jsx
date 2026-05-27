import { Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { Login } from './pages/Login.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Products } from './pages/Products.jsx';
import { Categories } from './pages/Categories.jsx';
import { Orders } from './pages/Orders.jsx';
import { Users } from './pages/Users.jsx';
import { Coupons } from './pages/Coupons.jsx';
import { Rewards } from './pages/Rewards.jsx';
import { Memberships } from './pages/Memberships.jsx';
import { Banners } from './pages/Banners.jsx';
import { Inventory } from './pages/Inventory.jsx';
import { Notifications } from './pages/Notifications.jsx';

function Protected({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <Protected>
            <Shell />
          </Protected>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
        <Route path="orders" element={<Orders />} />
        <Route path="users" element={<Users />} />
        <Route path="coupons" element={<Coupons />} />
        <Route path="rewards" element={<Rewards />} />
        <Route path="memberships" element={<Memberships />} />
        <Route path="banners" element={<Banners />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>
    </Routes>
  );
}
