import { useState } from 'react';
import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Coupons() {
  const { items, loading, error, reload } = useApiResource('/admin/coupons');
  const [form, setForm] = useState({ code: '', description: '', type: 'percentage', value: 10, minSubtotal: 0, autoApply: false, isActive: true });

  async function save(event) {
    event.preventDefault();
    await api.post('/admin/coupons', form);
    setForm({ ...form, code: '', description: '' });
    reload();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={save} className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Cupón</h2>
        <div className="mt-5 grid gap-4">
          <input className="premium-input" placeholder="Código" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} />
          <input className="premium-input" placeholder="Descripción" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select className="premium-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="percentage">Porcentaje</option>
            <option value="fixed">Monto fijo</option>
            <option value="free_shipping">Envío gratis</option>
          </select>
          <input className="premium-input" type="number" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} />
          <label className="flex items-center gap-3 text-sm text-white/60">
            <input type="checkbox" checked={form.autoApply} onChange={(e) => setForm({ ...form, autoApply: e.target.checked })} />
            Aplicación automática
          </label>
          <button className="premium-button">Guardar</button>
        </div>
      </form>
      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Cupones</h2>
        <DataState loading={loading} error={error} empty={!items.length}>
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <div key={item._id} className="flex items-center justify-between rounded-lg bg-white/[0.04] p-4">
                <div>
                  <p className="font-semibold text-neon">{item.code}</p>
                  <p className="text-sm text-white/45">{item.description}</p>
                </div>
                <p className="text-sm text-white/60">
                  {item.type} · {item.value}
                </p>
              </div>
            ))}
          </div>
        </DataState>
      </section>
    </div>
  );
}
