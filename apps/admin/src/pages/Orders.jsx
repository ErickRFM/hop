import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

const statuses = ['pendiente', 'pagado', 'preparando', 'enviado', 'entregado', 'cancelado', 'reembolsado'];

export function Orders() {
  const { items, loading, error, reload } = useApiResource('/admin/orders');
  const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

  async function updateStatus(id, status) {
    await api.patch(`/admin/orders/${id}/status`, { status, tracking: { note: 'Actualizado desde admin' } });
    reload();
  }

  return (
    <section className="glass rounded-lg p-5">
      <h2 className="text-lg font-semibold">Pedidos</h2>
      <DataState loading={loading} error={error} empty={!items.length}>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="text-white/45">
              <tr>
                <th className="py-3">Pedido</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actualizar</th>
              </tr>
            </thead>
            <tbody>
              {items.map((order) => (
                <tr key={order._id} className="border-t border-white/10">
                  <td className="py-4">
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-xs text-white/40">{new Date(order.createdAt).toLocaleString('es-MX')}</p>
                  </td>
                  <td>{order.user?.email}</td>
                  <td>{money.format(order.total)}</td>
                  <td>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-neon">{order.status}</span>
                  </td>
                  <td>
                    <select className="premium-input max-w-44 py-2" value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </section>
  );
}
