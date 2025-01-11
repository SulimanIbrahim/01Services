import React from 'react';
import useCandidateStore from '../store/useCandidateStore';
import styles from '../CandidatesSection.module.css';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useCandidateStore();

  return (
    <div className={styles.searchSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.searchContent}>
          <h1 className={styles.mainTitle}>All Innovative Minds</h1>
          <p className={styles.subTitle}>in One Place</p>
          <div className={styles.searchBarWrapper}>
            <input
              type="text"
              className={styles.searchBar}
              placeholder="Search candidates keywords or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search candidates"
            />
          </div>
        </div>
        <div className={styles.imageSpace}>
          {/* Space for future image */}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;