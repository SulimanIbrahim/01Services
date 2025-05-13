import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { setAuthToken, isLoggedIn } from '../../utils/auth';
import { useAuth } from './AuthContext';
import './Auth.css';

const Auth = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isStudent, setIsStudent] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/candidates');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('https://localhost/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.status === "ok" && data.data.token) {
        // Store token using the utility function
        setAuthToken(data.data.token);
        
        // Update auth context
        login(data.data.token);
        
        // Redirect to candidates page
        navigate('/candidates');
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleIntraLogin = () => {
    setLoading(true);
    // Mock authentication with Intra - in a real implementation, this would redirect to OAuth
    setTimeout(() => {
      // Create a mock token for the student
      const mockToken = 'student_' + Math.random().toString(36).substring(2, 15);
      setAuthToken(mockToken);
      login(mockToken);
      
      // Redirect to student portal
      navigate('/student/profile');
    }, 1000);
  };

  return (
    <div className="auth-split-screen">
      <div className="auth-form-container">
        <h2>Login</h2>
        <div className="login-toggle">
          <button 
            className={!isStudent ? "toggle-active" : "toggle-inactive"}
            onClick={() => setIsStudent(false)}
          >
            Regular Login
          </button>
          <button 
            className={isStudent ? "toggle-active" : "toggle-inactive"}
            onClick={() => setIsStudent(true)}
          >
            Student Login
          </button>
        </div>
        {error && <div className="error-message">{error}</div>}
        
        {isStudent ? (
          <div className="student-login-container">
            <p>42 Network Students Login</p>
            <button 
              className="intra-login-button" 
              onClick={handleIntraLogin} 
              disabled={loading}
            >
              {loading ? 'Connecting...' : 'Login with Intra'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        )}
        
        <div className="auth-footer">
          <Link to="/admin-login" className="admin-link">Admin Login</Link>
        </div>
      </div>
      <div className="auth-image-side">
        {/* This can be replaced with an <img /> or background image later */}
      </div>
    </div>
  );
};

export default Auth;
