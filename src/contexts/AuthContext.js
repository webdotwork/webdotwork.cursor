import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Проверка токена при загрузке
  useEffect(() => {
    const validateAuth = async () => {
      const savedToken = localStorage.getItem('token');
      if (savedToken) {
        try {
          const tokenData = await authAPI.validate();
          if (tokenData.valid) {
            setToken(savedToken);
            setUser({
              id: tokenData.user_id,
              username: tokenData.username
            });
          } else {
            // Токен невалиден - очищаем
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setToken(null);
            setUser(null);
          }
        } catch (error) {
          console.error('Token validation failed:', error);
          logout();
        }
      }
      setLoading(false);
    };

    validateAuth();
  }, []);

  // Функция логина
  const login = async (credentials) => {
    try {
      const data = await authAPI.login(credentials);

      setToken(data.token);
      setUser({
        id: data.user_id,
        username: data.username
      });

      return { success: true, user: data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  };

  // Функция регистрации
  const register = async (userData) => {
    try {
      const data = await authAPI.register(userData);

      setToken(data.token);
      setUser({
        id: data.user_id,
        username: userData.username
      });

      return { success: true, user: data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  };

  // Функция выхода
  const logout = () => {
    authAPI.logout();
    setToken(null);
    setUser(null);
  };

  // Значение контекста
  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
