import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar/SearchBar';
import styles from './CandidatesSection.module.css';

const CandidatesSection = () => {
  const navigate = useNavigate();

  const handleSearch = (query) => {
    navigate(`/candidates/results?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        <h1 className={styles.title}>Find Candidates</h1>
        <SearchBar onSearch={handleSearch} />
      </div>
    </div>
  );
};

export default CandidatesSection; 