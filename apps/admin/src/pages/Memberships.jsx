import { useState } from 'react';
import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Memberships() {
  const { items, loading, error, reload } = useApiResource('/admin/memberships');
  const [form, setForm] = useState({ name: '', tier: 'silver', price: 299, durationDays: 30, pointsMultiplier: 1.2, benefits: '' });

  async function save(event) {
    event.preventDefault();
    await api.post('/admin/memberships', { ...form, benefits: form.benefits.split(',').map((item) => item.trim()).filter(Boolean) });
    setForm({ ...form, name: '', benefits: '' });
    reload();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={save} className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Membresía VIP</h2>
        <div className="mt-5 grid gap-4">
          <input className="premium-input" placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <select className="premium-input" value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}>
            <option value="silver">silver</option>
            <option value="black">black</option>
            <option value="platinum">platinum</option>
          </select>
          <input className="premium-input" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
          <input className="premium-input" placeholder="Beneficios separados por coma" value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} />
          <button className="premium-button">Guardar</button>
        </div>
      </form>
      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Planes VIP</h2>
        <DataState loading={loading} error={error} empty={!items.length}>
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <div key={item._id} className="rounded-lg bg-white/[0.04] p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium">{item.name}</p>
                  <span className="text-neon">${item.price}</span>
                </div>
                <p className="mt-1 text-sm text-white/45">{item.tier} · x{item.pointsMultiplier} puntos · {item.durationDays} días</p>
              </div>
            ))}
          </div>
        </DataState>
      </section>
    </div>
  );
}
