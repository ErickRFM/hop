import { useState } from 'react';
import { api } from '../services/api.js';

export function Notifications() {
  const [form, setForm] = useState({ title: '', body: '', role: 'user' });
  const [message, setMessage] = useState('');

  async function send(event) {
    event.preventDefault();
    setMessage('');
    const { data } = await api.post('/admin/notifications', form);
    setMessage(data.result?.skipped ? 'Firebase no configurado o sin tokens.' : 'Notificación enviada.');
  }

  return (
    <form onSubmit={send} className="glass max-w-2xl rounded-lg p-5">
      <h2 className="text-lg font-semibold">Notificaciones push</h2>
      <div className="mt-5 grid gap-4">
        <input className="premium-input" placeholder="Título" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea className="premium-input min-h-28" placeholder="Mensaje" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
        <select className="premium-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="user">Usuarios</option>
          <option value="support">Soporte</option>
          <option value="admin">Admins</option>
          <option value="superadmin">Superadmins</option>
        </select>
        <button className="premium-button">Enviar push</button>
        {message ? <p className="text-sm text-neon">{message}</p> : null}
      </div>
    </form>
  );
}
