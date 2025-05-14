import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Auth/AuthContext';
import styles from './AdminAuth.module.css';
import { FaUserShield, FaLock } from 'react-icons/fa';

const AdminAuth = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Hardcoded admin credentials
      if (username === 'admin' && password === 'admin') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Use the login function from AuthContext
        login({ token: 'admin-token', user: { username, role: 'admin' } });
        
        // Navigate to admin dashboard
        navigate('/admin');
      } else {
        setError('Invalid admin credentials');
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.adminAuthContainer}>
      <div className={styles.adminAuthCard}>
        <div className={styles.adminAuthHeader}>
          <FaUserShield className={styles.adminIcon} />
          <h1>Admin Login</h1>
          <p>Enter your credentials to access the admin dashboard</p>
        </div>
        
        {error && <div className={styles.errorMessage}>{error}</div>}
        
        <form onSubmit={handleSubmit} className={styles.adminAuthForm}>
          <div className={styles.formGroup}>
            <label htmlFor="username">Username</label>
            <div className={styles.inputWithIcon}>
              <FaUserShield className={styles.inputIcon} />
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                required
              />
            </div>
          </div>
          
          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.inputWithIcon}>
              <FaLock className={styles.inputIcon} />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className={styles.adminLoginButton}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to Admin Panel'}
          </button>
        </form>
        
        <div className={styles.adminAuthFooter}>
          <p>This is a restricted area for authorized personnel only.</p>
          <a href="/" className={styles.regularLoginLink}>Go to Regular Login</a>
        </div>
      </div>
    </div>
  );
};

export default AdminAuth;
