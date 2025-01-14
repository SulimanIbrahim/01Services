import React from 'react';
import { FaLightbulb, FaUsers, FaHandshake, FaChartLine } from 'react-icons/fa';
import styles from './About.module.css';

const About = () => {
  const values = [
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "Driving technological advancement through cutting-edge solutions and creative thinking."
    },
    {
      icon: <FaUsers />,
      title: "Community",
      description: "Building strong relationships between talented individuals and forward-thinking companies."
    },
    {
      icon: <FaHandshake />,
      title: "Trust",
      description: "Maintaining transparency and reliability in all our partnerships and services."
    },
    {
      icon: <FaChartLine />,
      title: "Growth",
      description: "Fostering continuous learning and development for both candidates and businesses."
    }
  ];

  return (
    <div className={styles.aboutContainer}>
      <div className={styles.hero}>
        <h1>About Us</h1>
        <p>Connecting Talent with Opportunity</p>
      </div>

      <section className={styles.mission}>
        <div className={styles.content}>
          <h2>Our Mission</h2>
          <p>
            At 01 Services, we bridge the gap between exceptional talent and innovative
            opportunities. Our mission is to empower individuals through education and
            connect them with organizations that value growth and innovation.
          </p>
        </div>
      </section>

      <section className={styles.values}>
        <h2>Our Values</h2>
        <div className={styles.valuesGrid}>
          {values.map((value, index) => (
            <div key={index} className={styles.valueCard}>
              <div className={styles.iconWrapper}>
                {value.icon}
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.impact}>
        <h2>Our Impact</h2>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <h3>500+</h3>
            <p>Successful Placements</p>
          </div>
          <div className={styles.statItem}>
            <h3>50+</h3>
            <p>Partner Companies</p>
          </div>
          <div className={styles.statItem}>
            <h3>1000+</h3>
            <p>Workshop Graduates</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 