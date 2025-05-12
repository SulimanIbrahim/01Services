import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FaUsers, FaChartBar, FaCalendarAlt, FaProjectDiagram, FaTachometerAlt } from 'react-icons/fa';
import styles from './AdminLayout.module.css';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { path: '/admin', icon: <FaTachometerAlt />, label: 'Dashboard' },
    { path: '/admin/visitor-accounts', icon: <FaUsers />, label: 'Account Management' },
    { path: '/admin/candidate-overview', icon: <FaUsers />, label: 'Candidate Overview' },
    { path: '/admin/hr-insights', icon: <FaChartBar />, label: 'HR Insights' },
    { path: '/admin/workshops', icon: <FaCalendarAlt />, label: 'Workshops' },
    { path: '/admin/projects', icon: <FaProjectDiagram />, label: 'Projects & Problems' },
  ];

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const logout = () => {
    // Clear auth token and redirect to admin login
    localStorage.removeItem('authToken');
    navigate('/admin-login');
  };

  return (
    <div className={styles.adminContainer}>
      {/* Sidebar */}
      <div className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2>01Services</h2>
          <div className={styles.toggleButton} onClick={toggleMenu}>
            {menuOpen ? '×' : '☰'}
          </div>
        </div>
        
        <nav className={styles.sidebarNav}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.navItem} ${location.pathname === item.path ? styles.active : ''}`}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navLabel}>{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className={styles.sidebarFooter}>
          <button className={styles.logoutButton} onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className={styles.mainContent}>
        <header className={styles.header}>
          <div className={styles.headerToggle} onClick={toggleMenu}>
            ☰
          </div>
          <div className={styles.headerTitle}>
            Admin Panel
          </div>
          <div className={styles.headerUser}>
            <span className={styles.userIcon}>👤</span>
            <span className={styles.userName}>Admin</span>
          </div>
        </header>
        
        <div className={styles.contentWrapper}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
