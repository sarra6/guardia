import { createContext, useContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
const [user, setUser] = useState(() => {
  try {
    const raw = sessionStorage.getItem('guardia_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
});

const login = (userData) => {
  sessionStorage.setItem('guardia_user', JSON.stringify(userData));
  setUser(userData);
};

const logout = () => {
  sessionStorage.removeItem('guardia_user');
  setUser(null);
};

useEffect(() => {
  if (user) {
    sessionStorage.setItem('guardia_user', JSON.stringify(user));
  } else {
    sessionStorage.removeItem('guardia_user');
  }
}, [user]);

return (
  <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
    {children}
  </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
