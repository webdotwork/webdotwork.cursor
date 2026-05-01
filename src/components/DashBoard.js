import React from 'react';

const Dashboard = () => (
  <div style={{
    color: 'white',
    textAlign: 'center',
    marginTop: '50px',
    padding: '20px',
    background: 'rgba(0,0,0,0.7)',
    borderRadius: '10px',
    maxWidth: '500px',
    margin: '50px auto'
  }}>
    <h1>Dashboard</h1>
    <p>This is a protected route. Only authenticated users can see this.</p>
    <p>Check DevTools → Application → Local Storage to see JWT token.</p>
    <button
      onClick={() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }}
      style={{
        padding: '10px 20px',
        background: '#ff0000',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        marginTop: '20px'
      }}
    >
      Logout
    </button>
  </div>
);

export default Dashboard;
