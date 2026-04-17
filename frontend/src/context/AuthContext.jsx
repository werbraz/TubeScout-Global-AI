// ============================================
// context/AuthContext.jsx — Global Auth State
// ============================================
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem('ts_token'));
  const [loading, setLoading] = useState(true);

  // On mount: restore session from token
  useEffect(() => {
    const restore = async () => {
      if (!token) { setLoading(false); return; }
      try {
        const res = await authService.getMe();
        setUser(res.user);
      } catch {
        // Token invalid/expired
        localStorage.removeItem('ts_token');
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await authService.login({ email, password });
    localStorage.setItem('ts_token', res.token);
    setToken(res.token);
    setUser(res.user);
    return res;
  }, []);

  const register = useCallback(async (email, username, password) => {
    const res = await authService.register({ email, username, password });
    localStorage.setItem('ts_token', res.token);
    setToken(res.token);
    setUser(res.user);
    return res;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('ts_token');
    setToken(null);
    setUser(null);
  }, []);

  const updateApiKeys = useCallback(async (data) => {
    const res = await authService.updateApiKeys(data);
    setUser(prev => ({ ...prev, apiKey: res.apiKey }));
    return res;
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateApiKeys }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
