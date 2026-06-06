import { createContext, useContext, useState, useCallback } from 'react';
import { ADMIN_LOGIN, ADMIN_PASSWORD } from '../lib/constants';
import { store } from '../lib/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const s = sessionStorage.getItem('prf_user');
    return s ? JSON.parse(s) : null;
  });
  const [isAdmin, setIsAdmin] = useState(
    () => sessionStorage.getItem('prf_admin') === '1',
  );

  const loginUser = useCallback((login, password) => {
    const u = store.login(login, password);
    if (!u) return false;
    const session = { login: u.login, full_name: u.full_name };
    sessionStorage.setItem('prf_user', JSON.stringify(session));
    sessionStorage.removeItem('prf_admin');
    setUser(session);
    setIsAdmin(false);
    return true;
  }, []);

  const loginAdmin = useCallback((login, password) => {
    if (login !== ADMIN_LOGIN || password !== ADMIN_PASSWORD) return false;
    sessionStorage.setItem('prf_admin', '1');
    sessionStorage.removeItem('prf_user');
    setIsAdmin(true);
    setUser(null);
    return true;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.clear();
    setUser(null);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAdmin, loginUser, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth вне AuthProvider');
  return ctx;
}
