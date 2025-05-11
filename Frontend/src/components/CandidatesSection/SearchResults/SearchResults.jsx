import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FilterBar from './FilterBar';
import styles from './SearchResults.module.css';
import { FaUserCircle, FaSearch, FaDownload, FaFilter } from 'react-icons/fa';
import useCandidateStore from '../store/useCandidateStore';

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

  // Get candidates data and methods from store
  const { 
    candidates, 
    searchCandidates, 
    fetchCandidates,
    isLoading, 
    error 
  } = useCandidateStore();

  // State for the search input
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRole, setActiveRole] = useState('All');
  
  const fetchedRef = useRef(false); // Track if we've already fetched for this query

  // We'll handle all fetching in a single useEffect to avoid race conditions

  // Single useEffect to handle all data fetching scenarios
  useEffect(() => {
    // Create a unique key for this request to track in the ref
    const locationKey = location.key || 'initial';
    const locationState = location.state || {};
    const { query, type } = locationState;
    
    // Skip if we've already fetched for this exact location key
    if (fetchedRef.current === locationKey) {
      console.log('Skipping duplicate fetch for:', locationKey);
      return;
    }
    
    console.log('Search params from state:', locationState);
    
    // Store the current location key to prevent duplicate requests
    fetchedRef.current = locationKey;
    
    // Case 1: We have location state with role type
    if (locationState && Object.keys(locationState).length > 0) {
      if (type === 'role' && query) {
        console.log('Fetching candidates with specialization:', query);
        fetchCandidates(query);
        return;
      } else if (query) {
        console.log('Searching candidates with query:', query);
        searchCandidates(query);
        return;
      }
    }
    
    // Case 2: URL query parameters
    const searchParams = new URLSearchParams(location.search);
    const queryFromUrl = searchParams.get('query');
    const typeFromUrl = searchParams.get('type');
    
    if (queryFromUrl && typeFromUrl === 'role') {
      console.log('Fetching candidates with URL specialization:', queryFromUrl);
      fetchCandidates(queryFromUrl);
      return;
    } else if (queryFromUrl) {
      console.log('Searching candidates with URL query:', queryFromUrl);
      searchCandidates(queryFromUrl);
      return;
    }
    
    // Case 3: Default - fetch all candidates if we haven't returned yet
    console.log('Fetching all candidates (default)');
    fetchCandidates();
  }, [location, fetchCandidates, searchCandidates]);

  // No need for separate reset effect - we handle this directly in main effect

  // Update local filtered candidates when store candidates change
  useEffect(() => {
    if (candidates.length > 0) {
      setFilteredCandidates(candidates);
    } else {
      // Empty state if no data from API
      setFilteredCandidates([]);
    }
  }, [candidates]);

  const handleBack = () => {
    navigate('/');
  };

  const handleCandidateSelect = (candidate) => {
    setSelectedCandidate(candidate);
  };
  
  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchCandidates(searchQuery.trim());
    }
  };
  
  // Handle role button clicks
  const handleRoleClick = (role) => {
    setActiveRole(role);
    if (role === 'All') {
      fetchCandidates(); // Fetch all candidates
    } else {
      fetchCandidates(role); // Fetch by specialization
    }
  };
  
  // Handle CV download
  const handleDownloadCV = (e) => {
    e.stopPropagation();
    alert('CV download functionality would be implemented here');
    // In a real app, this would trigger the download of the CV file
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    
    // Start with all candidates from API
    let filtered = [...candidates];

    // Search query filter
    if (newFilters.searchQuery) {
      const query = newFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(candidate =>
        candidate.name.toLowerCase().includes(query) ||
        candidate.specialization.toLowerCase().includes(query)
      );
    }

    // Role filter
    if (newFilters.role !== 'All') {
      filtered = filtered.filter(candidate => 
        candidate.specialization.includes(newFilters.role)
      );
    }

    // Experience filter
    if (newFilters.experience !== 'All') {
      filtered = filtered.filter(candidate => {
        let years = Number.parseInt(candidate.years_of_experience);
        
        switch(newFilters.experience) {
          case '0-2 years':
            return years <= 2;
          case '2-3 years':
            return years > 2 && years <= 3;
          case '3-4 years':
            return years > 3 && years <= 4;
          case '4+ years':
            return years > 4;
          default:
            return true;
        }
      });
    }

    setFilteredCandidates(filtered);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={handleBack} className={styles.backButton}>
          <span>←</span> Back to Home
        </button>
      </div>
      
      {/* Search and Filter Section */}
      <div className={styles.searchAndFilterSection}>
        <div className={styles.searchContainer}>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Search by name, skills, or keywords"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>
            <button type="submit" className={styles.searchButton}>
              <FaSearch className={styles.searchIcon} />
              <span>Search</span>
            </button>
          </form>
        </div>
        
        <div className={styles.filterSection}>
          <div className={styles.filterHeader}>
            <FaFilter className={styles.filterIcon} />
            <h3>Filter by Role:</h3>
          </div>
          
          <div className={styles.roleFilters}>
            <button 
              onClick={() => handleRoleClick('All')} 
              className={`${styles.roleBtn} ${activeRole === 'All' ? styles.activeRole : ''}`}
            >
              All Roles
            </button>
            <button 
              onClick={() => handleRoleClick('Full Stack Developer')} 
              className={`${styles.roleBtn} ${activeRole === 'Full Stack Developer' ? styles.activeRole : ''}`}
            >
              Full Stack
            </button>
            <button 
              onClick={() => handleRoleClick('Frontend Developer')} 
              className={`${styles.roleBtn} ${activeRole === 'Frontend Developer' ? styles.activeRole : ''}`}
            >
              Frontend
            </button>
            <button 
              onClick={() => handleRoleClick('Backend Developer')} 
              className={`${styles.roleBtn} ${activeRole === 'Backend Developer' ? styles.activeRole : ''}`}
            >
              Backend
            </button>
            <button 
              onClick={() => handleRoleClick('Software Developer')} 
              className={`${styles.roleBtn} ${activeRole === 'Software Developer' ? styles.activeRole : ''}`}
            >
              Software Dev
            </button>
            <button 
              onClick={() => handleRoleClick('Software Engineer')} 
              className={`${styles.roleBtn} ${activeRole === 'Software Engineer' ? styles.activeRole : ''}`}
            >
              Software Eng
            </button>
            <button 
              onClick={() => handleRoleClick('DevOps Engineer')} 
              className={`${styles.roleBtn} ${activeRole === 'DevOps Engineer' ? styles.activeRole : ''}`}
            >
              DevOps
            </button>
            <button 
              onClick={() => handleRoleClick('Data Scientist')} 
              className={`${styles.roleBtn} ${activeRole === 'Data Scientist' ? styles.activeRole : ''}`}
            >
              Data Scientist
            </button>
            <button 
              onClick={() => handleRoleClick('Blockchain Developer')} 
              className={`${styles.roleBtn} ${activeRole === 'Blockchain Developer' ? styles.activeRole : ''}`}
            >
              Blockchain
            </button>
            <button 
              onClick={() => handleRoleClick('Machine Learning Engineer')} 
              className={`${styles.roleBtn} ${activeRole === 'Machine Learning Engineer' ? styles.activeRole : ''}`}
            >
              ML Engineer
            </button>
          </div>
          
          <FilterBar onFilterChange={handleFilterChange} />
        </div>
      </div>
      
      <div className={styles.resultsContainer}>
        <div className={styles.listSection}>
          <div className={styles.resultsHeader}>
            <h2 className={styles.resultsTitle}>
              {activeRole === 'All' 
                ? 'All Candidates' 
                : `${activeRole} Candidates`}
            </h2>
            <div className={styles.resultsCount}>
              {filteredCandidates.length} candidates found
            </div>
          </div>
          
          {isLoading ? (
            <p className={styles.loading}>Loading candidates...</p>
          ) : error ? (
            <div className={styles.error}>
              <p>Error loading candidates: {error}</p>
              <p>Please try again later.</p>
            </div>
          ) : filteredCandidates.length === 0 ? (
            <p className={styles.noResults}>No candidates found</p>
          ) : (
            filteredCandidates.map((candidate) => (
              <div 
                key={candidate._id || candidate.id}
                className={`${styles.candidateCard} ${
                  selectedCandidate?._id === candidate._id ? styles.selected : ''
                }`}
                onClick={() => handleCandidateSelect(candidate)}
              >
                <div className={styles.cardContent}>
                  <div className={styles.candidateAvatar}>
                    <FaUserCircle className={styles.avatarIcon} />
                  </div>
                  <div className={styles.cardInfo}>
                    <h3 className={styles.cardName}>{candidate.name}</h3>
                    <p className={styles.cardRole}>{candidate.specialization}</p>
                    <p className={styles.cardExperience}>{candidate.years_of_experience}+ years • {candidate.nationality}</p>
                  </div>
                  <button 
                    className={styles.downloadButton}
                    onClick={handleDownloadCV}
                  >
                    <FaDownload />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {selectedCandidate && (
          <div className={styles.previewSection}>
            <div className={styles.previewHeader}>
              <div className={styles.previewAvatar}>
                <FaUserCircle className={styles.largeAvatarIcon} />
              </div>
              <div>
                <h2 className={styles.candidateName}>{selectedCandidate.name}</h2>
                <p className={styles.candidateRole}>{selectedCandidate.specialization}</p>
              </div>
            </div>
            
            <div className={styles.candidateDetails}>
              <h3 className={styles.detailsTitle}>Contact Information</h3>
              <p className={styles.candidateDetail}><strong>Email:</strong> {selectedCandidate.email}</p>
              <p className={styles.candidateDetail}><strong>Phone:</strong> {selectedCandidate.phone}</p>
              
              <h3 className={styles.detailsTitle}>Professional Details</h3>
              <p className={styles.candidateDetail}><strong>Education:</strong> {selectedCandidate.education}</p>
              <p className={styles.candidateDetail}><strong>Experience:</strong> {selectedCandidate.years_of_experience}+ years</p>
              
              <h3 className={styles.detailsTitle}>Personal Information</h3>
              <p className={styles.candidateDetail}><strong>Nationality:</strong> {selectedCandidate.nationality}</p>
              <p className={styles.candidateDetail}><strong>Date of Birth:</strong> {selectedCandidate.DOB}</p>
            </div>
            
            <button className={styles.downloadCVButton}>
              <FaDownload className={styles.downloadIcon} />
              Download CV
            </button>
          </div>
        )} {!selectedCandidate && (
          <p className={styles.NoPreview}>No Preview <br></br> Select Candidate </p>
        )}
      </div>
    </div>
  );
};

export default SearchResults; 