import React from 'react';
import styles from './SearchResults.module.css';

const CandidatesList = ({ candidates = [], onCandidateSelect, selectedId }) => {
  console.log('Rendering candidates:', candidates);
  
  if (!candidates || candidates.length === 0) {
    return <div className={styles.noResults}>No candidates found</div>;
  }

  return (
    <div className={styles.candidatesList}>
      {candidates.map((candidate) => (
        <div
          key={candidate.id}
          className={`${styles.candidateCard} ${
            selectedId === candidate.id ? styles.selected : ''
          }`}
          onClick={() => onCandidateSelect(candidate)}
        >
          <div className={styles.cardContent}>
            <img 
              src={candidate.photo} 
              alt={candidate.name} 
              className={styles.cardPhoto}
            />
            <div className={styles.cardInfo}>
              <h3 className={styles.cardName}>{candidate.name}</h3>
              <p className={styles.cardRole}>{candidate.role}</p>
              <p className={styles.cardLocation}>{candidate.location}</p>
            </div>
          </div>
          <div className={styles.cardSkills}>
            {candidate.skills.slice(0, 3).map((skill, index) => (
              <span key={index} className={styles.skillTag}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CandidatesList; 