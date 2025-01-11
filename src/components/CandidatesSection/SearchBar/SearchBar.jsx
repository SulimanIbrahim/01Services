import React from 'react';
import useCandidateStore from '../store/useCandidateStore';
import styles from '../CandidatesSection.module.css';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useCandidateStore();

  return (
    <div className={styles.searchSection}>
      <input
        type="text"
        className={styles.searchBar}
        placeholder="Search candidates by name or role..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar; 