import axios from 'axios';

// Создаем единый экземпляр axios
const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Интерцептор для автоматической подстановки токена
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Интерцептор для обработки 401 ошибки
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Автоматический логаут при 401
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==================== АУТЕНТИФИКАЦИЯ ====================
export const login = async (credentials) => {
  const response = await api.post('/login', credentials);

  // Сохраняем токен и пользователя
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify({
      id: response.data.user_id,
      username: response.data.username
    }));
  }

  return response.data;
};

export const register = async (userData) => {
  const response = await api.post('/register', userData);

  // Сохраняем токен и пользователя
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify({
      id: response.data.user_id,
      username: userData.username
    }));
  }

  return response.data;
};

export const validateToken = async () => {
  const response = await api.post('/verify');
  return response.data;
};

export const logout = async () => {
  try {
    await api.post('/logout');
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
};

// ==================== ОБЪЕКТ ДЛЯ ИМПОРТА ====================
export const authAPI = {
  login,
  register,
  validate: validateToken,
  logout
};

// Экспорт основного экземпляра для кастомных запросов
export default api;
