import { createContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const AuthContext = createContext(null);

const HARDCODED_CREDENTIALS = { username: 'admin', password: '123' };
const DEFAULT_PROFILE = { name: 'Administrator', username: 'admin' };

export function AuthProvider({ children }) {
  const [user, setUser, removeUser] = useLocalStorage('auth_user', null);

  const login = useCallback(
    (username, password) => {
      if (
        username === HARDCODED_CREDENTIALS.username &&
        password === HARDCODED_CREDENTIALS.password
      ) {
        const userData = { ...DEFAULT_PROFILE, username };
        setUser(userData);
        return { success: true };
      }
      return { success: false, message: 'Invalid username or password.' };
    },
    [setUser]
  );

  const logout = useCallback(() => {
    removeUser();
  }, [removeUser]);

  const updateProfile = useCallback(
    (updates) => {
      setUser((prev) => ({ ...prev, ...updates }));
    },
    [setUser]
  );

  const value = { user, login, logout, updateProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
