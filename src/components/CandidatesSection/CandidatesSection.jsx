import React from 'react';
import SearchBar from './SearchBar/SearchBar';
import CandidatesList from './CandidatesList/CandidatesList';
import styles from './CandidatesSection.module.css';

const CandidatesSection = () => {
  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        {/* <h1 className={styles.title}>Find Candidates</h1> */}
        <SearchBar />
      </div>
      <CandidatesList />
    </div>
  );
};

export default CandidatesSection; 