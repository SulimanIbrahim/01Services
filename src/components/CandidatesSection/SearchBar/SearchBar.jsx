import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaUsers, FaCode, FaGraduationCap } from 'react-icons/fa';
import styles from './SearchBar.module.css';
import video from '../../../assets/typing-sun.mp4'

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/candidates/search', {
        state: {
          query: searchQuery.trim(),
          type: 'search'
        }
      });
    }
  };

  const handleRoleClick = (role) => {
    navigate('/candidates/search', {
      state: {
        query: role,
        type: 'search'
      }
    });
  };

  const handleBrowseAll = () => {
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
        <h2 className={styles.subTitle}>Access a pool of pre-screened tech professionals</h2>
        
        <div className={styles.searchContainer}>
          <form onSubmit={handleSubmit} className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Search by role or skills (e.g., 'Frontend Developer', 'React')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
              />
            </div>
            <button type="submit" className={styles.searchButton}>
              <FaSearch className={styles.searchIcon} />
              <span>Search Candidates</span>
            </button>
          </form>
        </div>

        <div className={styles.categories}>
          <span className={styles.categoryLabel}>Popular Roles:</span>
          <div className={styles.categoryTags}>
            <button 
              onClick={() => handleRoleClick('Full Stack Developer')} 
              className={styles.categoryTag}
            >
              Full Stack Developer
            </button>
            <button 
              onClick={() => handleRoleClick('DevOps Engineer')} 
              className={styles.categoryTag}
            >
              DevOps Engineer
            </button>
            <button 
              onClick={() => handleRoleClick('Data Scientist')} 
              className={styles.categoryTag}
            >
              Data Scientist
            </button>
            <button 
              onClick={() => handleRoleClick('Cloud Architect')} 
              className={styles.categoryTag}
            >
              Cloud Architect
            </button>
          </div>
        </div>

        <button onClick={handleBrowseAll} className={styles.browseAllButton}>
          Browse All Candidates
        </button>

        {/* <div className={styles.searchStats}>
          Access our database of 1,000+ verified tech professionals
        </div> */}
      </div>
    </div>
  );
};

export default SearchBar;