import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, getMe } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ep_token');
    const savedUser = localStorage.getItem('ep_user');
    if (token && savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      setRole(parsed.role);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    const { data } = await loginUser({ email, password, role });
    if (data.success) {
      localStorage.setItem('ep_token', data.token);
      localStorage.setItem('ep_user', JSON.stringify(data.user));
      setUser(data.user);
      setRole(data.user.role);
      return data.user;
    }
    throw new Error(data.message);
  };

  const logout = () => {
    localStorage.removeItem('ep_token');
    localStorage.removeItem('ep_user');
    setUser(null);
    setRole(null);
  };

  const getDashboardPath = (r) => {
    const paths = { admin: '/admin', teacher: '/admin', counselor: '/admin', student: '/student', parent: '/parent' };
    return paths[r] || '/';
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout, getDashboardPath }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
