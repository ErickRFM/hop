import { Link, NavLink, Outlet } from 'react-router-dom';
import { BarChart3, Boxes, Crown, Gift, Images, LayoutDashboard, LogOut, PackageCheck, Send, Tags, TicketPercent, Users, Warehouse } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Productos', icon: Boxes },
  { to: '/categories', label: 'Categorías', icon: Tags },
  { to: '/orders', label: 'Pedidos', icon: PackageCheck },
  { to: '/users', label: 'Usuarios', icon: Users },
  { to: '/coupons', label: 'Cupones', icon: TicketPercent },
  { to: '/rewards', label: 'Recompensas', icon: Gift },
  { to: '/memberships', label: 'Membresías', icon: Crown },
  { to: '/banners', label: 'Banners', icon: Images },
  { to: '/inventory', label: 'Inventario', icon: Warehouse },
  { to: '/notifications', label: 'Push', icon: Send }
];

export function Shell() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="border-b border-white/10 bg-black/20 p-4 backdrop-blur-xl lg:min-h-screen lg:border-b-0 lg:border-r">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-neon text-lg font-black text-obsidian">H</div>
          <div>
            <p className="font-semibold">Hush Haven</p>
            <p className="text-xs text-white/45">Admin Console</p>
          </div>
        </Link>
        <nav className="mt-8 grid gap-2">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive ? 'bg-white/12 text-neon' : 'text-white/65 hover:bg-white/7 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-white/45">{user?.email}</p>
          <button onClick={logout} className="mt-4 flex items-center gap-2 text-sm text-white/60 hover:text-neon">
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </div>
      </aside>
      <main className="min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-neon/80">Operación premium</p>
            <h1 className="text-2xl font-semibold sm:text-3xl">Panel de control</h1>
          </div>
          <div className="glass flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/60">
            <BarChart3 size={18} className="text-neon" />
            Dark mode activo
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
