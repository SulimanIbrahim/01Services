import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { removeAuthToken } from '../../../utils/auth';
import { useAuth } from '../../Auth/AuthContext';
import './StudentPortalLayout.css';

const StudentPortalLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Active page detection
  const isActive = (path) => {
    return location.pathname === path;
  };

  // Handle logout
  const handleLogout = () => {
    removeAuthToken();
    logout();
    navigate('/');
  };

  return (
    <div className="student-portal-layout">
      <div className="student-sidebar">
        <div className="student-sidebar-header">
          <div className="student-logo">42</div>
          <h2>Student Portal</h2>
        </div>
        
        <nav className="student-nav">
          <Link 
            to="/student/profile" 
            className={`nav-item ${isActive('/student/profile') ? 'active' : ''}`}
          >
            <span className="nav-icon">👤</span>
            Profile
          </Link>
          <Link 
            to="/student/workshops" 
            className={`nav-item ${isActive('/student/workshops') ? 'active' : ''}`}
          >
            <span className="nav-icon">🎓</span>
            Workshops & Events
          </Link>
        </nav>
        
        <div className="sidebar-footer">
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      
      <div className="student-content">
        <div className="student-header">
          <h1>42 Network</h1>
        </div>
        
        <main className="student-main-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default StudentPortalLayout;
