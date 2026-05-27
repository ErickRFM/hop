import { useState } from 'react';
import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Banners() {
  const { items, loading, error, reload } = useApiResource('/admin/banners');
  const [form, setForm] = useState({ title: '', subtitle: '', placement: 'mobile-home', ctaLabel: '', ctaUrl: '', order: 0, isActive: true });

  async function save(event) {
    event.preventDefault();
    await api.post('/admin/banners', form);
    setForm({ ...form, title: '', subtitle: '', ctaLabel: '', ctaUrl: '' });
    reload();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={save} className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Banner / carrusel</h2>
        <div className="mt-5 grid gap-4">
          <input className="premium-input" placeholder="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="premium-input" placeholder="Subtítulo" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
          <select className="premium-input" value={form.placement} onChange={(e) => setForm({ ...form, placement: e.target.value })}>
            <option value="mobile-home">Mobile home</option>
            <option value="landing-hero">Landing hero</option>
            <option value="admin">Admin</option>
          </select>
          <input className="premium-input" placeholder="CTA URL" value={form.ctaUrl} onChange={(e) => setForm({ ...form, ctaUrl: e.target.value })} />
          <button className="premium-button">Guardar</button>
        </div>
      </form>
      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Banners activos</h2>
        <DataState loading={loading} error={error} empty={!items.length}>
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <div key={item._id} className="rounded-lg bg-white/[0.04] p-4">
                <div className="flex justify-between gap-3">
                  <p className="font-medium">{item.title}</p>
                  <span className="text-xs text-neon">{item.placement}</span>
                </div>
                <p className="mt-1 text-sm text-white/45">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </DataState>
      </section>
    </div>
  );
}
