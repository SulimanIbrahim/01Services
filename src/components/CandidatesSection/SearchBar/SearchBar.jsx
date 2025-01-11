import React from 'react';
import useCandidateStore from '../store/useCandidateStore';
import styles from '../CandidatesSection.module.css';
import image1 from '../../../assets/www.png'

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useCandidateStore();

  return (
    <div className={styles.searchSection}>
        <div className={styles.imgContainer}>
            <div >
            {/* Space for future image */}
                <h1 className={styles.mainTitle}>All Innovative Minds</h1>
                <p className={styles.subTitle}>in One Place</p>
            </div>
            <div className={styles.imageSpace}>
                <img src={image1} alt="Search Candidates" className={styles.imageSpace} />
            </div>
        </div>
        <div className={styles.contentWrapper}>
            <div className={styles.searchContent}>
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
        </div>
    </div>
  );
};

export default SearchBar;