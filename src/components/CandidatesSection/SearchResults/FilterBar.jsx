import React from 'react';
import { FaFilter, FaMapMarkerAlt, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import styles from './FilterBar.module.css';

const FilterBar = ({ onFilterChange }) => {
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(prevFilters => ({
      ...prevFilters,
      [name]: value
    }));
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.filterHeader}>
        <FaFilter className={styles.filterIcon} />
        <span>Filters</span>
      </div>
      
      <div className={styles.filterGroup}>
        <div className={styles.filterItem}>
          <label>
            <FaBriefcase className={styles.fieldIcon} />
            <span>Role</span>
          </label>
          <select name="role" onChange={handleFilterChange}>
            <option value="All">All Roles</option>
            <option value="Software Engineer">Software Engineer</option>
            <option value="DevOps">DevOps Engineer</option>
            <option value="Full Stack">Full Stack Developer</option>
            <option value="Data Scientist">Data Scientist</option>
          </select>
        </div>

        <div className={styles.filterItem}>
          <label>
            <FaMapMarkerAlt className={styles.fieldIcon} />
            <span>Location</span>
          </label>
          <select name="location" onChange={handleFilterChange}>
            <option value="All">All Locations</option>
            <option value="Boston">Boston</option>
            <option value="Seattle">Seattle</option>
            <option value="San Francisco">San Francisco</option>
            <option value="New York">New York</option>
          </select>
        </div>

        <div className={styles.filterItem}>
          <label>
            <FaGraduationCap className={styles.fieldIcon} />
            <span>Experience</span>
          </label>
          <select name="experience" onChange={handleFilterChange}>
            <option value="All">All Levels</option>
            <option value="Entry">Entry Level</option>
            <option value="Mid">Mid Level</option>
            <option value="Senior">Senior Level</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar; 