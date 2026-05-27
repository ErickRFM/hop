import { useState } from 'react';
import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Categories() {
  const { items, loading, error, reload } = useApiResource('/admin/categories');
  const [form, setForm] = useState({ name: '', description: '', order: 0, isActive: true });

  async function save(event) {
    event.preventDefault();
    await api.post('/admin/categories', form);
    setForm({ name: '', description: '', order: 0, isActive: true });
    reload();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={save} className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Categoría</h2>
        <div className="mt-5 grid gap-4">
          <input className="premium-input" placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <textarea
            className="premium-input min-h-28"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input className="premium-input" type="number" placeholder="Orden" value={form.order} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} />
          <button className="premium-button">Guardar</button>
        </div>
      </form>
      <section className="glass rounded-lg p-5">
        <h2 className="text-lg font-semibold">Categorías</h2>
        <DataState loading={loading} error={error} empty={!items.length}>
          <div className="mt-4 grid gap-3">
            {items.map((item) => (
              <div key={item._id} className="rounded-lg bg-white/[0.04] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{item.name}</p>
                  <span className="text-xs text-neon">#{item.order}</span>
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
