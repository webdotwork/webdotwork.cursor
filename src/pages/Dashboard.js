import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

/**
 * Отображает защищенную страницу профиля пользователя.
 * @returns {JSX.Element}
 */
const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome, {user?.username}!</h1>
      <p>Email: {user?.email}</p>

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => navigate('/profile')}>Edit Profile</button>
        <button onClick={handleLogout} style={{ backgroundColor: '#dc3545' }}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
