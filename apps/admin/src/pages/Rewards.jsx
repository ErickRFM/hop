import { useState } from 'react';
import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Rewards() {
  const { items, loading, error, reload } = useApiResource('/admin/rewards');
  const [form, setForm] = useState({ name: '', description: '', pointsCost: 600, type: 'coupon', levelRequired: 'Velvet', stock: 999 });

  async function save(event) {
    event.preventDefault();
    await api.post('/admin/rewards', { ...form, payload: {} });
    setForm({ ...form, name: '', description: '' });
    reload();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={save} className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Recompensa</h2>
        <div className="mt-5 grid gap-4">
          <input className="premium-input" placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <textarea
            className="premium-input min-h-24"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input className="premium-input" type="number" value={form.pointsCost} onChange={(e) => setForm({ ...form, pointsCost: Number(e.target.value) })} />
          <select className="premium-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="coupon">Cupón</option>
            <option value="gift">Regalo</option>
            <option value="shipping">Envío</option>
            <option value="vip">VIP</option>
          </select>
          <select className="premium-input" value={form.levelRequired} onChange={(e) => setForm({ ...form, levelRequired: e.target.value })}>
            <option>Velvet</option>
            <option>Onyx</option>
            <option>Noir</option>
            <option>Diamond</option>
          </select>
          <button className="premium-button">Guardar</button>
        </div>
      </form>
      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Recompensas</h2>
        <DataState loading={loading} error={error} empty={!items.length}>
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <div key={item._id} className="rounded-lg bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.name}</p>
                  <span className="rounded-full bg-neon/10 px-3 py-1 text-xs text-neon">{item.pointsCost} pts</span>
                </div>
                <p className="mt-1 text-sm text-white/45">{item.description}</p>
              </div>
            ))}
          </div>
        </DataState>
      </section>
    </div>
  );
}
