import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function AuthForm({ isLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = isLogin
        ? await login(formData)
        : await register(formData);

      if (result.success) {
        setFormData({ username: '', password: '' });
        // Редирект на защищенную страницу
        navigate('/dashboard');
      } else {
        alert(`Error: ${result.error}`);
      }

    } catch (error) {
      alert('Unexpected error: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        value={formData.username}
        onChange={(e) => setFormData({...formData, username: e.target.value})}
        disabled={isSubmitting}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e) => setFormData({...formData, password: e.target.value})}
        disabled={isSubmitting}
        required
      />
      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          opacity: isSubmitting ? 0.7 : 1,
          padding: '12px',
          fontSize: '16px',
          background: 'linear-gradient(135deg, rgba(0,123,255,0.8), rgba(0,86,179,0.8))',
          border: '1px solid rgba(255,255,255,0.2)',
          backdropFilter: 'blur(10px)'
        }}
      >
        {isSubmitting ? 'Processing...' : (isLogin ? 'Login' : 'Register')}
      </button>
    </form>
  );
}

export default AuthForm;
