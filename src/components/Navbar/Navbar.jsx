import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';
import logo from '../../assets/208339073.png'

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <NavLink to="/candidates" className={styles.logo}>
          <img src={logo} alt='logo' className={styles.logoImg}/>
        </NavLink>
        <div className={styles['nav-links']}>
          <NavLink 
            to="/candidates" 
            className={({ isActive }) => 
              `${styles['nav-link']} ${isActive ? styles.active : ''}`
            }
          >
            Candidates
          </NavLink>
          <NavLink 
            to="/workshops" 
            className={({ isActive }) => 
              `${styles['nav-link']} ${isActive ? styles.active : ''}`
            }
          >
            Workshops
          </NavLink>
          <NavLink 
            to="/innovation-hub" 
            className={({ isActive }) => 
              `${styles['nav-link']} ${isActive ? styles.active : ''}`
            }
          >
            Innovation Hub
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `${styles['nav-link']} ${isActive ? styles.active : ''}`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `${styles['nav-link']} ${isActive ? styles.active : ''}`
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 