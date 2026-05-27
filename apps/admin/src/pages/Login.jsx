import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LockKeyhole } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: 'admin@hushhaven.local', password: 'Admin12345!' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message ?? err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass w-full max-w-md rounded-lg p-8 shadow-glow"
      >
        <div className="mb-8">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-neon text-obsidian">
            <LockKeyhole />
          </div>
          <p className="text-sm text-neon/80">Acceso privado</p>
          <h1 className="mt-1 text-3xl font-semibold">Hush Haven Admin</h1>
          <p className="mt-2 text-sm text-white/50">Operación discreta para catálogo, pedidos, cupones y recompensas.</p>
        </div>
        <label className="mb-3 block text-sm text-white/70">Email</label>
        <input className="premium-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label className="mb-3 mt-5 block text-sm text-white/70">Password</label>
        <input
          className="premium-input"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error ? <p className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-100">{error}</p> : null}
        <button className="premium-button mt-6 w-full" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </motion.form>
    </main>
  );
}
