import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FilterBar from './FilterBar';
import styles from './SearchResults.module.css';

const mockCandidates = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Senior Software Engineer',
    photo: 'https://randomuser.me/api/portraits/men/1.jpg',
    experience: [
      {
        company: 'Google',
        position: 'Software Engineer',
        years: '2020-2023'
      }
    ],
    about: 'Experienced software engineer with a strong background in full-stack development.',
    location: 'Boston',
    skills: ['React', 'Node.js', 'Python', 'AWS'],
    cv: '#'
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'DevOps Engineer',
    photo: 'https://randomuser.me/api/portraits/women/1.jpg',
    experience: [
      {
        company: 'Amazon',
        position: 'DevOps Engineer',
        years: '2019-2023'
      }
    ],
    about: 'DevOps engineer specializing in cloud infrastructure and automation.',
    location: 'Seattle',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
    cv: '#'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'Full Stack Developer',
    photo: 'https://randomuser.me/api/portraits/men/2.jpg',
    experience: [
      {
        company: 'Microsoft',
        position: 'Software Developer',
        years: '2018-2023'
      }
    ],
    about: 'Full stack developer with expertise in modern web technologies.',
    location: 'San Francisco',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    cv: '#'
  }
];

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [filters, setFilters] = useState({
    role: 'All',
    location: 'All',
    experience: 'All'
  });

  useEffect(() => {
    if (!location.state) {
      setFilteredCandidates(mockCandidates);
      return;
    }

    const { query, type } = location.state;
    console.log('Search params:', { query, type });

    if (type === 'all') {
      setFilteredCandidates(mockCandidates);
    } else {
      const filtered = mockCandidates.filter(candidate =>
        candidate.name.toLowerCase().includes((query || '').toLowerCase()) ||
        candidate.role.toLowerCase().includes((query || '').toLowerCase()) ||
        candidate.skills.some(skill => 
          skill.toLowerCase().includes((query || '').toLowerCase())
        )
      );
      setFilteredCandidates(filtered);
    }
  }, [location.state]);

  const handleBack = () => {
    navigate('/candidates');
  };

  const handleCandidateSelect = (candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    let filtered = [...mockCandidates];

    if (newFilters.role !== 'All') {
      filtered = filtered.filter(candidate => 
        candidate.role.includes(newFilters.role)
      );
    }

    if (newFilters.location !== 'All') {
      filtered = filtered.filter(candidate => 
        candidate.location === newFilters.location
      );
    }

    // Add more filter logic as needed
    setFilteredCandidates(filtered);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={() => navigate('/')} className={styles.backButton}>
          <span>←</span> Back
        </button>
        <FilterBar onFilterChange={handleFilterChange} />
      </div>
      
      <div className={styles.resultsContainer}>
        <div className={styles.listSection}>
          <div className={styles.resultsHeader}>
            <h2 className={styles.resultsTitle}>
              {location.state?.type === 'all' 
                ? 'All Candidates' 
                : `Search Results for "${location.state?.query || ''}"`}
            </h2>
            <div className={styles.resultsCount}>
              {filteredCandidates.length} candidates found
            </div>
          </div>
          
          {filteredCandidates.length === 0 ? (
            <p className={styles.noResults}>No candidates found</p>
          ) : (
            filteredCandidates.map((candidate) => (
              <div 
                key={candidate.id}
                className={`${styles.candidateCard} ${
                  selectedCandidate?.id === candidate.id ? styles.selected : ''
                }`}
                onClick={() => handleCandidateSelect(candidate)}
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
            ))
          )}
        </div>
        {selectedCandidate && (
          <div className={styles.previewSection}>
            <img 
              src={selectedCandidate.photo} 
              alt={selectedCandidate.name} 
              className={styles.candidatePhoto}
            />
            <h2 className={styles.candidateName}>{selectedCandidate.name}</h2>
            <p className={styles.candidateRole}>{selectedCandidate.role}</p>
            
            <div className={styles.aboutSection}>
              <h3>About</h3>
              <p>{selectedCandidate.about}</p>
            </div>

            <button className={styles.downloadButton}>
              Download CV
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults; 