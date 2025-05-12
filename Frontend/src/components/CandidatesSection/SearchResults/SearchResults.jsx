import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FilterBar from './FilterBar';
import styles from './SearchResults.module.css';
import { FaUserCircle, FaSearch, FaDownload, FaFilter , FaEye} from 'react-icons/fa';
import useCandidateStore from '../store/useCandidateStore';
import { getAuthToken } from '../../../utils/auth';

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [filters, setFilters] = useState({
    role: 'All',
    experience: 'All',
    education: 'All',
    nationality: 'All',
    searchQuery: ''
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
  
  // Define available roles
  const roles = [
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'DevOps Engineer',
    'Machine Learning Engineer',
    'Data Scientist',
    'Blockchain Developer',
    'Software Developer',
    'Software Engineer',
    'AI Engineer',
    'Cybersecurity Engineer',
    'Cloud Engineer',
    'Quantum Engineer',
    'IoT Engineer',
    'Robotics Engineer',
    'IT Engineer',
    'IT Consultant'
  ];

  // Define experience options
  const experienceOptions = [
    'All',
    '0-2 years',
    '3-5 years',
    '5-7 years',
    '7+ years'
  ];

  // Define education options
  const educationOptions = [
    'All',
    'Bachelor',
    'Master',
    'PhD',
    'Self-taught'
  ];

  // Define nationality options
  const nationalityOptions = [
    'All',
    'UAE',
    'UK',
    'USA',
    'Canada',
    'Germany',
    'India',
    'Other'
  ];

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
      // Apply current filters to the loaded candidates
      handleFilterChange(filters);
    } else {
      // Empty state if no data from API
      setFilteredCandidates([]);
    }
  }, [candidates]); // eslint-disable-line react-hooks/exhaustive-deps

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
    navigate(location.pathname, { state: null }); // Clear location state to prevent auto-search
    fetchedRef.current = false; // Reset fetch state to allow new fetch
    
    // Update filters and apply filtering
    const newFilters = { ...filters, role };
    setFilters(newFilters);
    handleFilterChange(newFilters);
  };

  // State for active filters
  const [activeExperience, setActiveExperience] = useState('All');
  const [activeEducation, setActiveEducation] = useState('All');
  const [activeNationality, setActiveNationality] = useState('All');

  // Handle experience filter click
  const handleExperienceClick = (experience) => {
    setActiveExperience(experience);
    // Create new filters object and apply filters
    const newFilters = { ...filters, experience };
    setFilters(newFilters);
    handleFilterChange(newFilters);
  };

  // Handle education filter click
  const handleEducationClick = (education) => {
    setActiveEducation(education);
    // Create new filters object and apply filters
    const newFilters = { ...filters, education };
    setFilters(newFilters);
    handleFilterChange(newFilters);
  };

  // Handle nationality filter click
  const handleNationalityClick = (nationality) => {
    setActiveNationality(nationality);
    // Create new filters object and apply filters
    const newFilters = { ...filters, nationality };
    setFilters(newFilters);
    handleFilterChange(newFilters);
  };

  // Handle CV preview with iframe
  const handleDownloadCV = async (candidate) => {
    // Create a status indicator that will be shown during the process
    const downloadStatusId = `preview-${candidate._id}`;
    const downloadDiv = document.createElement('div');
    downloadDiv.id = downloadStatusId;
    downloadDiv.style.position = 'fixed';
    downloadDiv.style.bottom = '20px';
    downloadDiv.style.right = '20px';
    downloadDiv.style.padding = '10px';
    downloadDiv.style.backgroundColor = '#034C53';
    downloadDiv.style.color = 'white';
    downloadDiv.style.borderRadius = '5px';
    downloadDiv.style.zIndex = '1000';
    
    try {
      console.log('Starting CV preview for candidate:', candidate);
      
      // Get auth token from cookie
      const token = getAuthToken();
      
      if (!token) {
        alert('Authentication required. Please log in to view CVs.');
        navigate('/');
        return;
      }
      
      // Show loading indicator
      downloadDiv.textContent = `Preparing CV for ${candidate.name}...`;
      document.body.appendChild(downloadDiv);
      
      // Generate URL for PDF streaming
      const apiUrl = `/api/mongo/download_cv`;
      
      // Create a modal for PDF preview
      const modal = document.createElement('div');
      modal.style.position = 'fixed';
      modal.style.top = '0';
      modal.style.left = '0';
      modal.style.width = '100%';
      modal.style.height = '100%';
      modal.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
      modal.style.zIndex = '1500';
      modal.style.display = 'flex';
      modal.style.flexDirection = 'column';
      modal.style.alignItems = 'center';
      modal.style.justifyContent = 'center';
      
      // Create modal header with close button
      const modalHeader = document.createElement('div');
      modalHeader.style.display = 'flex';
      modalHeader.style.justifyContent = 'space-between';
      modalHeader.style.alignItems = 'center';
      modalHeader.style.width = '90%';
      modalHeader.style.padding = '10px';
      modalHeader.style.backgroundColor = '#F2EFE7';
      modalHeader.style.borderTopLeftRadius = '8px';
      modalHeader.style.borderTopRightRadius = '8px';
      
      // Title
      const modalTitle = document.createElement('div');
      modalTitle.textContent = `${candidate.name}'s CV`;
      modalTitle.style.fontWeight = 'bold';
      modalTitle.style.color = '#034C53';
      modalHeader.appendChild(modalTitle);
      
      // Close button
      const closeButton = document.createElement('button');
      closeButton.textContent = 'X';
      closeButton.style.background = 'none';
      closeButton.style.border = 'none';
      closeButton.style.fontSize = '24px';
      closeButton.style.cursor = 'pointer';
      closeButton.style.color = '#034C53';
      closeButton.onclick = () => document.body.removeChild(modal);
      modalHeader.appendChild(closeButton);
      
      // Download button
      const downloadButton = document.createElement('button');
      downloadButton.textContent = 'Download';
      downloadButton.style.backgroundColor = '#034C53';
      downloadButton.style.color = 'white';
      downloadButton.style.border = 'none';
      downloadButton.style.padding = '5px 10px';
      downloadButton.style.borderRadius = '4px';
      downloadButton.style.marginRight = '10px';
      downloadButton.style.cursor = 'pointer';
      modalHeader.insertBefore(downloadButton, closeButton);
      
      // Create iframe for PDF
      const iframe = document.createElement('iframe');
      iframe.style.width = '90%';
      iframe.style.height = '85%';
      iframe.style.border = 'none';
      iframe.style.backgroundColor = 'white';
      
      // Add components to modal
      modal.appendChild(modalHeader);
      modal.appendChild(iframe);
      
      // Add modal to body
      document.body.appendChild(modal);
      
      // Make API request to get the PDF file
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          token,
          id: candidate._id 
        }),
        credentials: 'include'
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Server error:', errorText);
        throw new Error(`Failed to load CV. Status: ${response.status}`);
      }
      
      // Create a blob URL from the response
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      // Set the iframe source to the blob URL
      iframe.src = blobUrl;
      console.log('PDF loaded into iframe');
      
      // Set up download button
      downloadButton.onclick = () => {
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${candidate.name}_CV.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
      
      // Success! Update the status indicator
      downloadDiv.style.backgroundColor = '#4CAF50';
      downloadDiv.textContent = `CV for ${candidate.name} opened successfully`;
      
      // Remove the status div after 3 seconds
      setTimeout(() => {
        if (document.body.contains(downloadDiv)) {
          document.body.removeChild(downloadDiv);
        }
      }, 3000);
      
      // Clean up the blob URL when the modal is closed
      closeButton.addEventListener('click', () => {
        URL.revokeObjectURL(blobUrl);
      });
      
      console.log('CV preview initiated successfully');
      
    } catch (error) {
      console.error('Error in handleDownloadCV:', error);
      
      // Show error in the iframe if it exists
      const existingIframe = document.querySelector('iframe');
      if (existingIframe) {
        existingIframe.style.padding = '20px';
        existingIframe.style.backgroundColor = '#f8d7da';
        existingIframe.srcdoc = `<div style="color:#721c24; padding:20px; text-align:center;">
          <h3>Error Loading PDF</h3>
          <p>${error.message}</p>
        </div>`;
      }
      
      // Update status indicator with error
      if (document.body.contains(downloadDiv)) {
        downloadDiv.style.backgroundColor = '#F44336';
        downloadDiv.textContent = `Error loading CV: ${error.message}`;
        setTimeout(() => document.body.contains(downloadDiv) && document.body.removeChild(downloadDiv), 3000);
      } else {
        // If the status indicator wasn't added to the DOM yet, add it now
        downloadDiv.style.backgroundColor = '#F44336';
        downloadDiv.textContent = `Error: ${error.message}`;
        document.body.appendChild(downloadDiv);
        setTimeout(() => document.body.contains(downloadDiv) && document.body.removeChild(downloadDiv), 3000);
      }
    }
  };

  const handleFilterChange = (newFilters) => {
    // For debugging
    console.log('Applying filters:', newFilters);
    console.log('Total candidates before filtering:', candidates.length);
    
    // Start with all candidates from API
    let filtered = [...candidates];
    console.log('Starting filtering with', filtered.length, 'candidates');

    try {
      // Search query filter
      if (newFilters.searchQuery) {
        const query = newFilters.searchQuery.toLowerCase();
        filtered = filtered.filter(candidate =>
          candidate.name.toLowerCase().includes(query) ||
          candidate.specialization.toLowerCase().includes(query)
        );
      }

      // Role filter
      if (newFilters.role && newFilters.role !== 'All') {
        filtered = filtered.filter(candidate => 
          candidate.specialization && candidate.specialization.includes(newFilters.role)
        );
        console.log('After role filter:', filtered.length);
      }

      // Experience filter
      if (newFilters.experience && newFilters.experience !== 'All') {
        filtered = filtered.filter(candidate => {
          if (!candidate.years_of_experience) return false;
          let years = Number.parseInt(candidate.years_of_experience);
          
          switch(newFilters.experience) {
            case '0-2 years':
              return years <= 2;
            case '3-5 years':
              return years > 2 && years <= 5;
            case '5-7 years':
              return years > 5 && years <= 7;
            case '7+ years':
              return years > 7;
            default:
              return true;
          }
        });
        console.log('After experience filter:', filtered.length);
      }

      // Education filter
      if (newFilters.education && newFilters.education !== 'All') {
        filtered = filtered.filter(candidate => 
          candidate.education && candidate.education.includes(newFilters.education)
        );
        console.log('After education filter:', filtered.length);
      }

      // Nationality filter
      if (newFilters.nationality && newFilters.nationality !== 'All') {
        filtered = filtered.filter(candidate => 
          candidate.nationality && candidate.nationality.includes(newFilters.nationality)
        );
        console.log('After nationality filter:', filtered.length);
      }
    } catch (err) {
      console.error('Error during filtering:', err);
      // If there's an error, don't filter at all
      filtered = [...candidates];
    }
    
    console.log('Final filtered candidates:', filtered.length);
    setFilteredCandidates(filtered);
    setFilters(newFilters);
  };

  return (
    <div className={styles.container}>
      {/* <div className={styles.header}>
        <button onClick={handleBack} className={styles.backButton}>
          <span>←</span> Back to Home
        </button>
      </div>
       */}
      {/* Search and Filter Section */}
      <div className={styles.searchAndFilterSection}>
      <button onClick={handleBack} className={styles.backButton}>
          <span>←</span> Back to Home
        </button>
        <div className={styles.searchFilterContainer}>
          <div className={styles.searchContainer}>
            <form className={styles.searchForm} onSubmit={handleSearch}>
              <div className={styles.inputGroup}>
                <FaSearch className={styles.searchIconInField} />
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Search by name, skills, or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button type="submit" className={styles.searchButton}>
                <FaSearch className={styles.searchIcon} />
                Search
              </button>
            </form>
          </div>
        </div>
        
        <div className={styles.searchResultsContainer}>
          {/* Role filters */}
          <div className={styles.roleFilters}>
            <button
              className={`${styles.roleBtn} ${activeRole === 'All' ? styles.activeRole : ''}`}
              onClick={() => handleRoleClick('All')}
            >
              All Roles
            </button>
            {roles.map((role) => (
              <button
                key={role}
                className={`${styles.roleBtn} ${activeRole === role ? styles.activeRole : ''}`}
                onClick={() => handleRoleClick(role)}
              >
                {role === 'Full Stack Developer' ? 'Full Stack' :
                 role === 'Frontend Developer' ? 'Frontend' :
                 role === 'Backend Developer' ? 'Backend' :
                 role === 'Software Developer' ? 'Software Dev' :
                 role === 'Software Engineer' ? 'Software Eng' :
                 role === 'DevOps Engineer' ? 'DevOps' :
                 role === 'Blockchain Developer' ? 'Blockchain' :
                 role === 'Machine Learning Engineer' ? 'ML Engineer' :
                 role}
              </button>
            ))}
          </div>
          
          {/* Dropdown Filters */}
          <div className={styles.horizontalFilters}>
            {/* Experience filter dropdown */}
            <div className={styles.filterDropdown}>
              <label htmlFor="experience-select" className={styles.filterLabel}>Experience:</label>
              <select 
                id="experience-select"
                className={styles.selectFilter}
                value={activeExperience}
                onChange={(e) => handleExperienceClick(e.target.value)}
              >
                {experienceOptions.map((exp) => (
                  <option key={exp} value={exp}>{exp}</option>
                ))}
              </select>
            </div>

            {/* Education filter dropdown */}
            <div className={styles.filterDropdown}>
              <label htmlFor="education-select" className={styles.filterLabel}>Education:</label>
              <select
                id="education-select"
                className={styles.selectFilter}
                value={activeEducation}
                onChange={(e) => handleEducationClick(e.target.value)}
              >
                {educationOptions.map((edu) => (
                  <option key={edu} value={edu}>{edu}</option>
                ))}
              </select>
            </div>

            {/* Nationality filter dropdown */}
            <div className={styles.filterDropdown}>
              <label htmlFor="nationality-select" className={styles.filterLabel}>Nationality:</label>
              <select
                id="nationality-select"
                className={styles.selectFilter}
                value={activeNationality}
                onChange={(e) => handleNationalityClick(e.target.value)}
              >
                {nationalityOptions.map((nat) => (
                  <option key={nat} value={nat}>{nat}</option>
                ))}
              </select>
            </div>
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
                      
                      {/* Skills circles */}
                      {candidate.skills && candidate.skills.length > 0 && (
                        <div className={styles.skillsContainer}>
                          {candidate.skills.slice(0, 3).map((skill, index) => (
                            <span key={index} className={styles.skillCircle}>
                              {skill}
                            </span>
                          ))}
                          {candidate.skills.length > 3 && (
                            <span className={styles.skillCircle}>+{candidate.skills.length - 3}</span>
                          )}
                        </div>
                      )}
                    </div>
                    <button 
                      className={styles.downloadButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadCV(candidate);
                      }}
                    >
                      <FaDownload />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {selectedCandidate ? (
            <div className={styles.previewSection}>
              {/* Modern Profile Card Header */}
              <div className={styles.profileCard}>
                {/* Background with download button absolute positioned on top */}
                <div className={styles.profileCardBackground}>
                  <button className={styles.headerDownloadButton} onClick={() => handleDownloadCV(selectedCandidate)}>
                    <FaEye className={styles.downloadIcon} /> 
                    <span>Preview CV</span>
                  </button>
                </div>
                
                <div className={styles.profileContent}>
                  <div className={styles.previewAvatar}>
                    <FaUserCircle className={styles.largeAvatarIcon} />
                  </div>
                  <div className={styles.profileTextContent}>
                    <h2 className={styles.previewName}>{selectedCandidate.name}</h2>
                    <div className={styles.roleBadge}>
                      {selectedCandidate.specialization}
                    </div>
                    
                    {/* Skills circles in preview */}
                    {/* {selectedCandidate.skills && selectedCandidate.skills.length > 0 && (
                      <div className={styles.previewSkillsContainer}>
                        {selectedCandidate.skills.map((skill, index) => (
                          <span key={index} className={styles.previewSkillCircle}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    )} */}
                  </div>
                </div>
              </div>
              
              {/* Candidate Information Sections */}
              <div className={styles.infoContainer}>
                {/* Contact Information Card */}
                <div className={styles.infoCard}>
                  <div className={styles.infoCardHeader}>
                    <span className={styles.infoIcon}>📞</span>
                    <h3 className={styles.infoTitle}>Contact Details</h3>
                  </div>
                  <div className={styles.infoCardContent}>
                    <div className={styles.infoItem}>
                      <span className={styles.infoLabel}>Email</span>
                      <span className={styles.infoValue}>{selectedCandidate.email}</span>
                    </div>
                    <div className={styles.infoItem}>
                      <span className={styles.infoLabel}>Phone</span>
                      <span className={styles.infoValue}>{selectedCandidate.phone}</span>
                    </div>
                  </div>
                </div>
                
                {/* Professional Details Card */}
                <div className={styles.infoCard}>
                  <div className={styles.infoCardHeader}>
                    <span className={styles.infoIcon}>💼</span>
                    <h3 className={styles.infoTitle}>Professional Summary</h3>
                  </div>
                  <div className={styles.infoCardContent}>
                    <div className={styles.infoGrid}>
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Experience</span>
                        <span className={styles.infoValue}>
                          <span className={styles.highlightedText}>{selectedCandidate.years_of_experience}+</span> years
                        </span>
                      </div>
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Education</span>
                        <span className={styles.infoValue}>{selectedCandidate.education}</span>
                      </div>
                      
                      {/* Skills section */}
                      {selectedCandidate.skills && selectedCandidate.skills.length > 0 && (
                        <div className={styles.infoItem} style={{ gridColumn: '1 / span 2', marginTop: '10px' }}>
                          <span className={styles.infoLabel}>Skills</span>
                          <div className={styles.previewSkillsContainer} style={{ marginTop: '8px' }}>
                            {selectedCandidate.skills.map((skill, index) => (
                              <span key={index} className={styles.previewSkillCircle}>
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Nationality</span>
                        <span className={styles.infoValue}>{selectedCandidate.nationality}</span>
                      </div>
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Birth Date</span>
                        <span className={styles.infoValue}>{selectedCandidate.date_of_birth || selectedCandidate.DOB}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* No bottom download button anymore, moved to header */}
              </div>
            </div>
          ) : (
            <div className={styles.NoPreview}>
              <p>No candidate selected</p>
              <p><strong>Click on a candidate card</strong> to view their complete profile</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;