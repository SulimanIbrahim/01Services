import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaUsers, FaLaptopCode, FaLightbulb, FaInfoCircle, FaEnvelope, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../Auth/AuthContext';
import styles from './Navbar.module.css';
import logo from '../../assets/3.png'; // Import the logo image

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll listener
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContent}>
        <Link to="/" className={styles.logoContainer}>
          <img src={logo} alt="01 Services Logo" className={styles.logo} />
        </Link>

        <div className={styles.navLinks}>
          <Link 
            to="/candidates" 
            className={`${styles.navLink} ${location.pathname === '/candidates' ? styles.activeLink : ''}`}
          >
            <FaUsers className={styles.navIcon} />
            <span>Candidates</span>
          </Link>

          <Link 
            to="/workshops" 
            className={`${styles.navLink} ${location.pathname === '/workshops' ? styles.activeLink : ''}`}
          >
            <FaLaptopCode className={styles.navIcon} />
            <span>Workshops</span>
          </Link>

          <Link 
            to="/innovation-hub" 
            className={`${styles.navLink} ${location.pathname === '/innovation-hub' ? styles.activeLink : ''}`}
          >
            <FaLightbulb className={styles.navIcon} />
            <span>Innovation Hub</span>
          </Link>

          <Link 
            to="/about" 
            className={`${styles.navLink} ${location.pathname === '/about' ? styles.activeLink : ''}`}
          >
            <FaInfoCircle className={styles.navIcon} />
            <span>About</span>
          </Link>

          <Link 
            to="/contact" 
            className={`${styles.navLink} ${location.pathname === '/contact' ? styles.activeLink : ''}`}
          >
            <FaEnvelope className={styles.navIcon} />
            <span>Contact</span>
          </Link>
          
          {isAuthenticated && (
            <button 
              className={styles.logoutButton}
              onClick={async () => {
                const success = await logout();
                if (success) {
                  navigate('/');
                }
              }}
            >
              <FaSignOutAlt className={styles.navIcon} />
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 