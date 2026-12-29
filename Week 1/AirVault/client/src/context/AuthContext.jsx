import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, getStoredToken, setStoredToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [loading, setLoading] = useState(Boolean(getStoredToken()));

  const clearSession = useCallback(() => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(
    async (activeToken = token) => {
      if (!activeToken) {
        setUser(null);
        setLoading(false);
        return null;
      }

      try {
        const data = await api.me(activeToken);
        setUser(data.user);
        return data.user;
      } catch (error) {
        if (error.status === 401 || error.status === 403) {
          clearSession();
        }
        return null;
      } finally {
        setLoading(false);
      }
    },
    [clearSession, token]
  );

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    refreshUser(token);
  }, [token, refreshUser]);

  const register = useCallback(async ({ name, email, password }) => {
    const data = await api.register({ name, email, password });
    setStoredToken(data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const data = await api.login({ email, password });
    setStoredToken(data.token);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: Boolean(user && token),
    isAdmin: user?.role === 'admin',
    register,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
