import React from 'react';
import styles from '../CandidatesSection.module.css';

const CandidateCard = ({ candidate }) => {
  return (
    <div className={styles.candidateCard}>
      <div className={styles.cardHeader}>
        <h3 className={styles.candidateName}>{candidate.name}</h3>
        <span className={styles.candidateRole}>{candidate.role}</span>
      </div>
      <div className={styles.cardBody}>
        <p className={styles.candidateEmail}>{candidate.email}</p>
        <div className={styles.candidateExperience}>
          <h4>Experience</h4>
          {candidate.experience.map((exp, index) => (
            <div key={index} className={styles.experienceItem}>
              <p className={styles.companyName}>{exp.company}</p>
              <p className={styles.position}>{exp.position}</p>
              <p className={styles.years}>{exp.years}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;