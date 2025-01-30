import React from 'react';
import styles from './Modal.module.css';
import { useNavigate } from 'react-router-dom';

const Modal = ({ workshop, onClose }) => {
  const navigate = useNavigate();

  const handleEnrollClick = () => {
    const workshopData = {
      title: workshop.title,
      // Add any other workshop details you want to pass
    };
    
    const registrationUrl = `/workshop-registration?workshop=${encodeURIComponent(JSON.stringify(workshopData))}`;
    window.open(registrationUrl, '_blank');
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        <div className={styles.modalContent}>
          <img 
            src={workshop.image} 
            alt={workshop.title} 
            className={styles.modalImage} 
          />
          <h2>{workshop.fullDetails.programName}</h2>
          
          <section className={styles.section}>
            <h3>Learning Outcomes</h3>
            <ul>
              {workshop.fullDetails.learningOutcomes.map((outcome, index) => (
                <li key={index}>{outcome}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h3>Learning Style</h3>
            <p>{workshop.fullDetails.learningStyle}</p>
            <p>{workshop.fullDetails.learnByDoing}</p>
          </section>

          <section className={styles.section}>
            <h3>Program Contents</h3>
            {workshop.fullDetails.sessions ? (
              // For first workshop format
              workshop.fullDetails.sessions.map((session, index) => (
                <div key={index} className={styles.session}>
                  <h4>{session.title}</h4>
                  <ul>
                    {session.topics.map((topic, topicIndex) => (
                      <li key={topicIndex}>{topic}</li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              // For second workshop format
              workshop.fullDetails.programContents.map((content, index) => (
                <div key={index} className={styles.session}>
                  <h4>{content.title}</h4>
                  <ul>
                    {content.topics.map((topic, topicIndex) => (
                      <li key={topicIndex}>{topic}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </section>

          <section className={styles.section}>
            <h3>Additional Information</h3>
            <p><strong>Language:</strong> {workshop.fullDetails.language}</p>
            <p><strong>Target Audience:</strong> {workshop.fullDetails.targetAudience}</p>
          </section>

          <button 
            className={styles.enrollButton}
            onClick={handleEnrollClick}
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal; 