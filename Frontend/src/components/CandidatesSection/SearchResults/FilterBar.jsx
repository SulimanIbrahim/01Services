import React, { useState } from 'react';
import styles from './FilterBar.module.css';
import { FaFilter, FaSearch, FaBriefcase, FaClock, FaCode } from 'react-icons/fa';

const FilterBar = ({ onFilterChange }) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    role: 'All',
    experience: 'All',
    skills: [],
    searchQuery: ''
  });

  const roles = ['All', 'Software Engineer', 'Frontend Developer', 'Full Stack Developer'];
  const experiences = ['All', '0-2 years', '2-3 years', '3-4 years', '4+ years'];
  const techSkills = ['React', 'Node.js', 'JavaScript', 'Python', 'TypeScript', 'MongoDB'];

  const handleChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className={styles.filterContainer}>
      <div className={styles.searchBar}>
        <FaSearch className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search by name, role, or skills..."
          value={filters.searchQuery}
          onChange={(e) => handleChange('searchQuery', e.target.value)}
        />
        <button 
          className={styles.filterToggle}
          onClick={() => setIsFilterOpen(!isFilterOpen)}
        >
          <FaFilter /> Filters
        </button>
      </div>

      {isFilterOpen && (
        <div className={styles.filterDropdown}>
          <div className={styles.filterGroup}>
            <div className={styles.filterItem}>
              <FaBriefcase className={styles.filterIcon} />
              <select
                value={filters.role}
                onChange={(e) => handleChange('role', e.target.value)}
              >
                <option value="" disabled>Role</option>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            <div className={styles.filterItem}>
              <FaClock className={styles.filterIcon} />
              <select
                value={filters.experience}
                onChange={(e) => handleChange('experience', e.target.value)}
              >
                <option value="" disabled>Experience</option>
                {experiences.map(exp => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>

            <div className={styles.filterItem}>
              <FaCode className={styles.filterIcon} />
              <div className={styles.skillsSelect}>
                <div className={styles.selectedSkills}>
                  {filters.skills.map(skill => (
                    <span key={skill} className={styles.skillTag}>
                      {skill}
                      <button onClick={() => {
                        const newSkills = filters.skills.filter(s => s !== skill);
                        handleChange('skills', newSkills);
                      }}>×</button>
                    </span>
                  ))}
                </div>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value && !filters.skills.includes(e.target.value)) {
                      handleChange('skills', [...filters.skills, e.target.value]);
                    }
                  }}
                >
                  <option value="">Skills</option>
                  {techSkills.map(skill => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar; 