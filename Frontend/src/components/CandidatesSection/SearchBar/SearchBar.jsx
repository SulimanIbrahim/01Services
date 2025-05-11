import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaCode, FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import styles from './SearchBar.module.css';
import video from '../../../assets/typing-sun.mp4'

// Rename component to LandingPage since it's not a search bar anymore
const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/candidates/search', {
      state: {
        type: 'all'
      }
    });
  };

  return (
    <div className={styles.heroSection}>
      <video
        autoPlay
        loop
        muted
        playsInline
        className={styles.backgroundVideo}
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className={styles.serviceIcons}>
        <div className={styles.iconBox}>
          <FaUsers className={styles.icon} />
          <span>Tech Talent Pool</span>
        </div>
        <div className={styles.iconBox}>
          <FaCode className={styles.icon} />
          <span>Verified Skills</span>
        </div>
        <div className={styles.iconBox}>
          <FaGraduationCap className={styles.icon} />
          <span>Experience Levels</span>
        </div>
      </div>

      <div className={styles.searchContent}>
        <h1 className={styles.mainTitle}>FIND YOUR NEXT TECH TALENT</h1>
        <h2 className={styles.subTitle}>Access a pool of pre-screened tech professionals ready to join your team</h2>
        
        <div className={styles.startButtonContainer}>
          <button onClick={handleGetStarted} className={styles.startButton}>
            <span>Start Exploring Talent</span>
            <FaArrowRight className={styles.arrowIcon} />
          </button>
          <p className={styles.startDescription}>
            Browse our curated database of qualified tech candidates
          </p>
        </div>

        <div className={styles.featureList}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🚀</div>
            <div className={styles.featureText}>
              <h3>Extensive Role Selection</h3>
              <p>From Full Stack to Machine Learning Engineers</p>
            </div>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🔍</div>
            <div className={styles.featureText}>
              <h3>Advanced Filtering</h3>
              <p>Filter by experience, skills, and education</p>
            </div>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📄</div>
            <div className={styles.featureText}>
              <h3>Quick CV Download</h3>
              <p>Instantly access candidate resumes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;