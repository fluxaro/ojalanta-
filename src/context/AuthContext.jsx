import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem('oj_token') || null);
  const [loading, setLoading] = useState(!!localStorage.getItem('oj_token'));
  const [error,   setError]   = useState(null);

  // Restore session on mount
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    authApi.profile(token)
      .then(data => setUser(data?.data || data))
      .catch(() => { localStorage.removeItem('oj_token'); setToken(null); })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    setError(null);
    const data = await authApi.login(email, password);
    const t = data?.data?.token || data?.token;
    const u = data?.data?.user  || data?.user || data?.data;
    if (!t) throw new Error('No token returned');
    localStorage.setItem('oj_token', t);
    setToken(t);
    setUser(u);
    return u;
  }, []);

  const register = useCallback(async (name, email, password, role = 'customer') => {
    setError(null);
    const data = await authApi.register(name, email, password, role);
    const t = data?.data?.token || data?.token;
    const u = data?.data?.user  || data?.user || data?.data;
    if (t) {
      localStorage.setItem('oj_token', t);
      setToken(t);
      setUser(u);
    }
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('oj_token');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, error, setError, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
