import { useEffect, useState } from 'react';
import { DollarSign, Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { StatCard } from '../components/StatCard.jsx';
import { api } from '../services/api.js';

export function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message ?? err.message));
  }, []);

  if (error) return <div className="rounded-lg bg-red-500/10 p-4 text-red-100">{error}</div>;

  const stats = data?.stats ?? {};
  const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={DollarSign} label="Revenue" value={money.format(stats.revenue ?? 0)} hint="Ventas confirmadas" />
        <StatCard icon={ShoppingBag} label="Pedidos" value={stats.orders ?? '...'} hint={`${stats.conversion ?? 0}% conversión`} />
        <StatCard icon={Package} label="Productos" value={stats.products ?? '...'} hint="Activos" />
        <StatCard icon={Users} label="Usuarios" value={stats.users ?? '...'} hint="Clientes registrados" />
      </div>

      <section className="glass rounded-lg p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Revenue 14 días</h2>
            <p className="text-sm text-white/45">Tendencia de pedidos y ventas.</p>
          </div>
          <TrendingUp className="text-neon" />
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data?.revenueByDay ?? []}>
              <defs>
                <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9ef7e4" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#9ef7e4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.08)" />
              <XAxis dataKey="_id" stroke="rgba(255,255,255,.45)" />
              <YAxis stroke="rgba(255,255,255,.45)" />
              <Tooltip contentStyle={{ background: '#101018', border: '1px solid rgba(255,255,255,.12)', borderRadius: 8 }} />
              <Area dataKey="revenue" stroke="#9ef7e4" fill="url(#revenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <h2 className="text-lg font-semibold">Últimos pedidos</h2>
          <div className="mt-4 grid gap-3">
            {(data?.latestOrders ?? []).map((order) => (
              <div key={order._id} className="flex items-center justify-between rounded-lg bg-white/[0.04] p-3 text-sm">
                <div>
                  <p className="font-medium">{order.orderNumber}</p>
                  <p className="text-white/45">{order.user?.email}</p>
                </div>
                <span className="text-neon">{money.format(order.total)}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="glass rounded-lg p-5">
          <h2 className="text-lg font-semibold">Stock bajo</h2>
          <div className="mt-4 grid gap-3">
            {(data?.lowStock ?? []).map((product) => (
              <div key={product._id} className="flex items-center justify-between rounded-lg bg-white/[0.04] p-3 text-sm">
                <p>{product.name}</p>
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-red-100">{product.stock} uds</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
