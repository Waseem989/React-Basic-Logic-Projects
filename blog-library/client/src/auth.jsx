import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem('token')) return setLoading(false);
    api('/auth/me').then((d) => setUser(d.user)).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const h = (e) => {
      // sirf tab logout jab token invalid (401) ho ya account block ho
      if (e.detail === 401) logout();
    };
    window.addEventListener('auth-error', h);
    return () => window.removeEventListener('auth-error', h);
  }, []);

  const save = (d) => {
    localStorage.setItem('token', d.token);
    setUser(d.user);
    return d.user;
  };
  const login = async (email, password) => save(await api('/auth/login', { method: 'POST', body: { email, password } }));
  const register = async (name, email, password) => save(await api('/auth/register', { method: 'POST', body: { name, email, password } }));
  const adminLogin = async (email, password) => save(await api('/auth/admin-login', { method: 'POST', body: { email, password } }));
  const logout = () => { localStorage.removeItem('token'); setUser(null); };

  return <Ctx.Provider value={{ user, loading, login, register, adminLogin, logout }}>{children}</Ctx.Provider>;
}
