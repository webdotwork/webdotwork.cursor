import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';
import DisplacedBackground from '../components/DisplacedBackground';

const LoginPage = ({ isRegister = false }) => {
  const [isLogin, setIsLogin] = useState(!isRegister);
  // const [frequency, setFrequency] = useState(91.5); // начальное значение

  return (
    <div className="login-page-container">
      <DisplacedBackground />
      {/* БЛОК LOGIN-PAGE */}
      <div className="login-page">
        <h1>{isLogin ? 'Login' : 'Register'}</h1>
        <AuthForm isLogin={isLogin} />
        <button
          onClick={() => setIsLogin(!isLogin)}
          style={{ marginTop: '20px', backgroundColor: 'transparent', color: '#007bff' }}
        >
          {isLogin ? 'Need to register?' : 'Already have an account?'}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
