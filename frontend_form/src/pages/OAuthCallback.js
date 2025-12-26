import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import './Auth.css';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setUserFromToken } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (error) {
      toast.error('Authentication failed. Please try again.');
      navigate('/login');
      return;
    }

    if (token) {
      // Save token and redirect to dashboard
      localStorage.setItem('token', token);
      setUserFromToken(token);
      toast.success('Successfully logged in! 🎉');
      navigate('/dashboard');
    } else {
      toast.error('No authentication token received.');
      navigate('/login');
    }
  }, [searchParams, navigate, setUserFromToken]);

  return (
    <div className="auth-page robot-bg">
      <div className="dark-overlay"></div>
      <div className="login-card" style={{ textAlign: 'center', padding: '3rem' }}>
        <div className="btn-loader" style={{ 
          width: '50px', 
          height: '50px', 
          margin: '0 auto 1.5rem',
          borderWidth: '3px'
        }}></div>
        <h2 style={{ color: '#fff', marginBottom: '0.5rem' }}>Authenticating...</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>Please wait while we log you in.</p>
      </div>
    </div>
  );
};

export default OAuthCallback;

