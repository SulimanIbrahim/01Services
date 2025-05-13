import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { setAuthToken, isLoggedIn, getUserType } from '../../utils/auth';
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
      // Check user type to determine where to navigate
      const userType = getUserType();
      if (userType === 'student') {
        navigate('/student/profile');
      } else {
        navigate('/candidates');
      }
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
        // Get user type from response or default to 'regular'
        const userType = data.data.user_type || 'regular';
        
        // Store token and user type using the utility function
        setAuthToken(data.data.token, userType);
        
        // Update auth context with token and user type
        login(data.data.token, userType);
        
        // Redirect to candidates page for regular users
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

  const handleIntraLogin = async () => {
    setLoading(true);
    setError('');
    
    try {
      // Call the student-specific login endpoint
      const response = await fetch('https://localhost/api/student/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: 'student_' + Math.random().toString(36).substring(2, 6), // Generate random student username
          password: 'intra_auth' // In a real implementation, this would use OAuth tokens
        }),
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (data.status === "ok" && data.data.token) {
        // Store token with user_type=student
        setAuthToken(data.data.token, 'student');
        
        // Update auth context
        login(data.data.token, 'student');
        
        // Redirect to student portal
        navigate('/student/profile');
      } else {
        setError('Student login failed. Please try again.');
      }
    } catch (err) {
      console.error('Student login error:', err);
      setError('An error occurred during student login. Please try again later.');
    } finally {
      setLoading(false);
    }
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
