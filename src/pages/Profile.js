import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: user?.email || '',
    username: user?.username || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(formData);
    navigate('/dashboard');
  };

  return (
    <div className="profile">
      <h1>Profile Settings</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) => setFormData({...formData, username: e.target.value})}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <button type="submit">Save Changes</button>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          style={{ backgroundColor: '#6c757d', marginLeft: '10px' }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default Profile;
