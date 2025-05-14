import React, { useState } from 'react';
import { FaSearch, FaEye, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import styles from './CandidateOverview.module.css';

const CandidateOverview = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  
  // Mock data for candidates
  const mockCandidates = [
    { id: 1, name: "Bachir Ammar", specialization: "Full Stack Developer", nationality: "UAE", skills: ["React", "Node.js", "JavaScript", "Python", "MongoDB"], viewCount: 42 },
    { id: 2, name: "Sara Ahmed", specialization: "Frontend Developer", nationality: "Egypt", skills: ["React", "CSS", "JavaScript", "UI/UX"], viewCount: 38 },
    { id: 3, name: "Mohammed Al Farsi", specialization: "Backend Developer", nationality: "Oman", skills: ["Java", "Spring", "MySQL", "Docker"], viewCount: 27 },
    { id: 4, name: "Fatima Hassan", specialization: "DevOps Engineer", nationality: "Saudi Arabia", skills: ["AWS", "Docker", "Kubernetes", "CI/CD"], viewCount: 31 },
    { id: 5, name: "Khalid Al Zaabi", specialization: "Machine Learning Engineer", nationality: "UAE", skills: ["Python", "TensorFlow", "Data Analysis", "Computer Vision"], viewCount: 45 },
    { id: 6, name: "Leila Mansour", specialization: "Blockchain Developer", nationality: "Lebanon", skills: ["Solidity", "Ethereum", "Smart Contracts", "JavaScript"], viewCount: 22 },
    { id: 7, name: "Omar Saeed", specialization: "Data Scientist", nationality: "Jordan", skills: ["Python", "R", "Machine Learning", "Data Visualization"], viewCount: 36 },
    { id: 8, name: "Zainab Al Hosani", specialization: "Frontend Developer", nationality: "UAE", skills: ["React", "Vue.js", "CSS", "Responsive Design"], viewCount: 29 },
  ];
  
  // Handle column sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  // Get sort icon based on current sort state
  const getSortIcon = (field) => {
    if (sortField !== field) return <FaSort />;
    return sortDirection === 'asc' ? <FaSortUp /> : <FaSortDown />;
  };
  
  // Filter and sort candidates
  const filteredCandidates = mockCandidates
    .filter(candidate => 
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.nationality.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortField === 'viewCount') {
        return sortDirection === 'asc' ? a.viewCount - b.viewCount : b.viewCount - a.viewCount;
      } else {
        const aValue = a[sortField].toLowerCase();
        const bValue = b[sortField].toLowerCase();
        
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      }
    });
  
  // Calculate total view count
  const totalViewCount = mockCandidates.reduce((sum, candidate) => sum + candidate.viewCount, 0);
  
  // Get most viewed candidate
  const mostViewedCandidate = [...mockCandidates].sort((a, b) => b.viewCount - a.viewCount)[0];

  return (
    <div className={styles.overviewContainer}>
      <h1 className={styles.pageTitle}>Candidate Overview</h1>
      
      <div className={styles.statsCards}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{mockCandidates.length}</div>
          <div className={styles.statLabel}>Total Candidates</div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statValue}>{totalViewCount}</div>
          <div className={styles.statLabel}>Total Profile Views</div>
        </div>
        
        <div className={styles.statCard}>
          <div className={styles.statValue}>{mostViewedCandidate.name}</div>
          <div className={styles.statLabel}>Most Viewed Candidate</div>
          <div className={styles.statSubtext}>{mostViewedCandidate.viewCount} views</div>
        </div>
      </div>
      
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h2 className={styles.sectionTitle}>Candidate Database</h2>
          
          <div className={styles.searchBox}>
            <FaSearch className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search candidates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>
        
        <div className={styles.tableWrapper}>
          <table className={styles.candidatesTable}>
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} className={styles.sortableHeader}>
                  Name {getSortIcon('name')}
                </th>
                <th onClick={() => handleSort('specialization')} className={styles.sortableHeader}>
                  Specialization {getSortIcon('specialization')}
                </th>
                <th onClick={() => handleSort('nationality')} className={styles.sortableHeader}>
                  Nationality {getSortIcon('nationality')}
                </th>
                <th>Skills</th>
                <th onClick={() => handleSort('viewCount')} className={styles.sortableHeader}>
                  Views {getSortIcon('viewCount')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCandidates.map(candidate => (
                <tr key={candidate.id}>
                  <td>{candidate.name}</td>
                  <td>{candidate.specialization}</td>
                  <td>{candidate.nationality}</td>
                  <td>
                    <div className={styles.skillsList}>
                      {candidate.skills.map((skill, index) => (
                        <span key={index} className={styles.skillTag}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className={styles.viewCount}>
                      <FaEye className={styles.viewIcon} />
                      <span>{candidate.viewCount}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredCandidates.length === 0 && (
          <div className={styles.noResults}>
            No candidates found matching your search
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateOverview;
