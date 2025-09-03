import React, { createContext, useContext, useEffect, useState } from 'react';

const defaultAuth = { token: null, login: () => {}, logout: () => {} };
const AuthContext = createContext(defaultAuth);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const login = (t) => {
    localStorage.setItem('token', t);
    setToken(t);
    // No need to call setAuthToken since the interceptor handles it automatically
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    // No need to call setAuthToken since the interceptor handles it automatically
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}