import React from 'react';
import styles from './SearchResults.module.css';

const CandidatePreview = ({ candidate }) => {
  return (
    <div className={styles.preview}>
      <div className={styles.previewHeader}>
        <img 
          src={candidate.photo} 
          alt={candidate.name} 
          className={styles.candidatePhoto}
        />
        <h2 className={styles.candidateName}>{candidate.name}</h2>
        <p className={styles.candidateRole}>{candidate.role}</p>
      </div>
      
      <div className={styles.previewBody}>
        <div className={styles.previewSection}>
          <h3>About</h3>
          <p>{candidate.about}</p>
        </div>

        <div className={styles.previewSection}>
          <h3>Experience</h3>
          {candidate.experience.map((exp, index) => (
            <div key={index} className={styles.experienceItem}>
              <h4>{exp.company}</h4>
              <p>{exp.position}</p>
              <p className={styles.years}>{exp.years}</p>
            </div>
          ))}
        </div>

        <button 
          className={styles.downloadButton}
          onClick={() => window.open(candidate.cv, '_blank')}
        >
          Download CV
        </button>
      </div>
    </div>
  );
};

export default CandidatePreview;