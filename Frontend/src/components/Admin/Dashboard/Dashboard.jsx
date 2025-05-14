import React from 'react';
import { FaUsers, FaChartBar, FaCalendarAlt, FaProjectDiagram, FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import styles from './Dashboard.module.css';

const Dashboard = () => {
  // Mock data for dashboard stats
  const stats = [
    { id: 1, icon: <FaUsers />, label: 'Total Candidates', value: 128, color: '#3498db' },
    { id: 2, icon: <FaChartBar />, label: 'HR Companies', value: 42, color: '#2ecc71' },
    { id: 3, icon: <FaCalendarAlt />, label: 'Active Workshops', value: 15, color: '#e74c3c' },
    { id: 4, icon: <FaProjectDiagram />, label: 'Student Projects', value: 23, color: '#9b59b6' }
  ];

  // Mock data for recent activities
  const activities = [
    { id: 1, action: 'New candidate added', user: 'System', time: '10 minutes ago' },
    { id: 2, action: 'HR Manager viewed candidate profile', user: 'Sarah Johnson', time: '25 minutes ago' },
    { id: 3, action: 'New workshop registration', user: 'Mohammad Al Farsi', time: '1 hour ago' },
    { id: 4, action: 'Visitor account created', user: 'Admin', time: '3 hours ago' },
    { id: 5, action: 'New problem statement submitted', user: 'Tech Solutions LLC', time: '5 hours ago' }
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.pageTitle}>Admin Dashboard</h1>
      
      <div className={styles.statsGrid}>
        {stats.map(stat => (
          <div 
            key={stat.id} 
            className={styles.statCard}
            style={{ borderTopColor: stat.color }}
          >
            <div className={styles.statIcon} style={{ color: stat.color }}>
              {stat.icon}
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.dashboardSection}>
        <h2 className={styles.sectionTitle}>Recent Activities</h2>
        <div className={styles.activityList}>
          {activities.map(activity => (
            <div key={activity.id} className={styles.activityItem}>
              <div className={styles.activityDot}></div>
              <div className={styles.activityContent}>
                <div className={styles.activityAction}>{activity.action}</div>
                <div className={styles.activityMeta}>
                  <span className={styles.activityUser}>{activity.user}</span>
                  <span className={styles.activityTime}>{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className={styles.dashboardSection}>
        <h2 className={styles.sectionTitle}>Quick Actions</h2>
        <div className={styles.quickActions}>
          <button className={styles.actionButton}>Generate Visitor Account</button>
          <button className={styles.actionButton}>View Latest Candidates</button>
          <button className={styles.actionButton}>Manage Workshops</button>
          <button className={styles.actionButton}>Review Problem Statements</button>
        </div>
      </div>
      
      <div className={styles.websiteButtonContainer}>
        <a 
          href="/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className={styles.websiteButton}
        >
          <FaEye className={styles.websiteButtonIcon} />
          See the Website
          <FaExternalLinkAlt className={styles.externalLinkIcon} />
        </a>
      </div>
    </div>
  );
};

export default Dashboard;
