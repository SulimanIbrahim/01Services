import React from 'react';
import CandidateCard from './CandidateCard';
import useCandidateStore from '../store/useCandidateStore';
import styles from '../CandidatesSection.module.css';

const CandidatesList = () => {
  const filteredCandidates = useCandidateStore((state) => state.filteredCandidates);
  const searchQuery = useCandidateStore((state) => state.searchQuery);

  if (!searchQuery.trim()) {
    return null;
  }

  if (filteredCandidates.length === 0) {
    return (
      <div className={styles.noResults}>
        No candidates found matching "{searchQuery}"
      </div>
    );
  }

  return (
    <div className={styles.candidatesGrid}>
      {filteredCandidates.map(candidate => (
        <CandidateCard key={candidate.id} candidate={candidate} />
      ))}
    </div>
  );
};

export default CandidatesList; 