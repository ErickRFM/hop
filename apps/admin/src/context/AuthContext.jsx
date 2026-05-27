import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('hh_user');
    return raw ? JSON.parse(raw) : null;
  });

  async function login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    if (!['superadmin', 'admin', 'support'].includes(data.user.role)) throw new Error('Esta cuenta no tiene acceso admin');
    localStorage.setItem('hh_access_token', data.tokens.accessToken);
    localStorage.setItem('hh_refresh_token', data.tokens.refreshToken);
    localStorage.setItem('hh_user', JSON.stringify(data.user));
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem('hh_access_token');
    localStorage.removeItem('hh_refresh_token');
    localStorage.removeItem('hh_user');
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, logout, isAuthenticated: Boolean(user) }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
