import { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
const load = () => { try { return JSON.parse(localStorage.getItem('sp_auth')) || {}; } catch { return {}; } };

export function AuthProvider({ children }) {
  const [state, setState] = useState(() => { const s = load(); return { customer: s.customer || null, token: s.token || null, role: s.role || null }; });
  const login = (customer, token) => {
    const s = { customer, token, role: customer.role };
    setState(s);
    try { localStorage.setItem('sp_auth', JSON.stringify(s)); } catch {}
  };
  const logout = () => { setState({ customer: null, token: null, role: null }); try { localStorage.removeItem('sp_auth'); } catch {} };
  return <AuthContext.Provider value={{ ...state, login, logout }}>{children}</AuthContext.Provider>;
}
