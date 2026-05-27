import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Inventory() {
  const { items, loading, error } = useApiResource('/admin/inventory');
  return (
    <section className="glass rounded-lg p-5">
      <h2 className="text-lg font-semibold">Inventario</h2>
      <DataState loading={loading} error={error} empty={!items.length}>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="text-white/45">
              <tr><th className="py-3">Producto</th><th>SKU</th><th>Stock</th><th>Variantes</th><th>Status</th></tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-t border-white/10">
                  <td className="py-4">{item.name}</td>
                  <td>{item.sku}</td>
                  <td className={item.stock <= item.lowStockThreshold ? 'text-red-200' : 'text-neon'}>{item.stock}</td>
                  <td>{(item.variants ?? []).map((variant) => `${variant.sku}: ${variant.stock}`).join(' · ')}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </section>
  );
}
