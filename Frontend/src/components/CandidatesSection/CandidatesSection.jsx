import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar/SearchBar';
import styles from './CandidatesSection.module.css';
import useCandidateStore from './store/useCandidateStore';

const CandidatesSection = () => {
  const navigate = useNavigate();
  const { fetchCandidates, searchCandidates, isLoading, error } = useCandidateStore();

  // Fetch candidates when component mounts
  useEffect(() => {
    // Preload all candidates
    fetchCandidates();
  }, [fetchCandidates]);

  const handleSearch = (query) => {
    if (query) {
      navigate(`/candidates/results?q=${encodeURIComponent(query)}`, {
        state: { query, type: 'search' }
      });
    } else {
      navigate('/candidates/results', {
        state: { type: 'all' }
      });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.searchContainer}>
        <h1 className={styles.title}>Find Candidates</h1>
        {error && <p className={styles.error}>Error: {error}</p>}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default CandidatesSection; 