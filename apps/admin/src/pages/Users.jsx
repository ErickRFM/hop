import { api } from '../services/api.js';
import { DataState } from '../components/DataState.jsx';
import { useApiResource } from '../hooks/useApiResource.js';

export function Users() {
  const { items, loading, error, reload } = useApiResource('/admin/users');

  async function setStatus(id, status) {
    await api.patch(`/admin/users/${id}`, { status });
    reload();
  }

  return (
    <section className="glass rounded-lg p-5">
      <h2 className="text-lg font-semibold">Usuarios</h2>
      <DataState loading={loading} error={error} empty={!items.length}>
        <div className="mt-4 grid gap-3">
          {items.map((user) => (
            <div key={user._id} className="grid gap-3 rounded-lg bg-white/[0.04] p-4 md:grid-cols-[1fr_auto_auto] md:items-center">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-white/45">{user.email}</p>
              </div>
              <div className="text-sm text-white/55">
                {user.gamification?.level} · {user.gamification?.points ?? 0} pts
              </div>
              <select className="premium-input max-w-36 py-2" value={user.status} onChange={(e) => setStatus(user._id, e.target.value)}>
                <option value="active">active</option>
                <option value="blocked">blocked</option>
              </select>
            </div>
          ))}
        </div>
      </DataState>
    </section>
  );
}
