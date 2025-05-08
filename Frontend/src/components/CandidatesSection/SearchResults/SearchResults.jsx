import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FilterBar from './FilterBar';
import styles from './SearchResults.module.css';
import { FaUserCircle } from 'react-icons/fa';
import bachirCV from '../../../assets/CVs To Share June 2024/Bachir_Ammar_CV.pdf';
import sumaiyaCV from '../../../assets/CVs To Share June 2024/Sumaiya Fathima_CV.pdf';
import obadaCV from '../../../assets/CVs To Share June 2024/Obada_Outabachi_CV.pdf';
import abdullohCV from '../../../assets/CVs To Share June 2024/Abdulloh Rashidov_CV.pdf';
import abdullahCV from '../../../assets/CVs To Share June 2024/Abdullah Ghazi_CV.pdf';
import aminaCV from '../../../assets/CVs To Share June 2024/Amina_Alnaqbi_CV.pdf';
import syimykCV from '../../../assets/CVs To Share June 2024/Syimyk Zhakypov_CV.pdf';
import mariamCV from '../../../assets/CVs To Share June 2024/Mariam Kovoor_CV.pdf';
import alexandraCV from '../../../assets/CVs To Share June 2024/Alexandra_Ball_CV.pdf';
import mustafaCV from '../../../assets/CVs To Share June 2024/Mustafa Radwan_CV.pdf';


const realCandidates = [
  {
    id: 1,
    name: 'Bachir Ammar',
    role: 'Software Engineer',
    photo: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Software Engineer',
        years: '4+ years'
      }
    ],
    about: 'Experienced software engineer with expertise in full-stack development, focusing on React, Node.js, and cloud technologies. Strong problem-solving skills and experience in building scalable applications.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'Node.js', 'JavaScript', 'Python', 'MongoDB'],
    cvPath: bachirCV
  },
  {
    id: 2,
    name: 'Sumaiya Fathima',
    role: 'Software Developer | Instrumentation Engineer',
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sumaiya&backgroundColor=39484f&mouth=smile&gender=female&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Software Developer',
        years: '2+ years'
      }
    ],
    about: 'Software Developer with a background in Instrumentation Engineering. Experienced in building responsive web applications and working with modern JavaScript frameworks.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'JavaScript', 'HTML/CSS', 'Python', 'SQL'],
    cvPath: sumaiyaCV
  },
  {
    id: 3,
    name: 'Obada Outabachi',
    role: 'Full Stack Developer',
    photo: "https://images.unsplash.com/photo-1562788869-4ed32648eb72?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Full Stack Developer',
        years: '3+ years'
      }
    ],
    about: 'Full Stack Developer with strong expertise in modern web technologies. Experienced in building end-to-end applications using React and Node.js ecosystem.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'Node.js', 'JavaScript', 'TypeScript', 'PostgreSQL'],
    cvPath: obadaCV
  },
  {
    id: 4,
    name: 'Abdulloh Rashidov',
    role: 'Frontend Developer',
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Frontend Developer',
        years: '2+ years'
      }
    ],
    about: 'Frontend Developer with expertise in React and modern JavaScript frameworks. Experienced in building responsive and user-friendly web applications.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'JavaScript', 'HTML/CSS', 'TypeScript', 'Redux'],
    cvPath: abdullohCV
  },
  {
    id: 5,
    name: 'Abdullah Ghazi',
    role: 'Software Engineer',
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Software Engineer',
        years: '3+ years'
      }
    ],
    about: 'Software Engineer with strong background in full-stack development. Experienced in building scalable applications and working with modern technologies.',
    location: 'Abu Dhabi, UAE',
    skills: ['JavaScript', 'Python', 'React', 'Node.js', 'SQL'],
    cvPath: abdullahCV
  },
  {
    id: 6,
    name: 'Amina Alnaqbi',
    role: 'Software Developer',
    photo: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sumaiya&backgroundColor=39484f&mouth=smile&gender=female&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Software Developer',
        years: '2+ years'
      }
    ],
    about: 'Software Developer with experience in web development and application design. Strong problem-solving skills and attention to detail.',
    location: 'Abu Dhabi, UAE',
    skills: ['Java', 'JavaScript', 'React', 'SQL', 'HTML/CSS'],
    cvPath: aminaCV
  },
  {
    id: 7,
    name: 'Syimyk Zhakypov',
    role: 'Full Stack Developer',
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Full Stack Developer',
        years: '3+ years'
      }
    ],
    about: 'Full Stack Developer with expertise in both frontend and backend development. Experienced in building complete web applications from scratch.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'Python'],
    cvPath: syimykCV
  },
  {
    id: 8,
    name: 'Mariam Kovoor',
    role: 'Software Engineer',
    photo: "https://images.unsplash.com/photo-1598550880863-4e8aa3d0edb4?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sumaiya&backgroundColor=39484f&mouth=smile&gender=female&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Software Engineer',
        years: '2+ years'
      }
    ],
    about: 'Software Engineer with focus on web development and cloud technologies. Strong analytical skills and experience in agile development.',
    location: 'Abu Dhabi, UAE',
    skills: ['JavaScript', 'React', 'AWS', 'Node.js', 'Python'],
    cvPath: mariamCV
  },
  {
    id: 9,
    name: 'Alexandra Ball',
    role: 'Frontend Developer',
    photo: "https://images.unsplash.com/photo-1580894732930-0baebb5d1414?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Frontend Developer',
        years: '3+ years'
      }
    ],
    about: 'Frontend Developer specializing in creating responsive and intuitive user interfaces. Experienced in modern JavaScript frameworks and UI/UX principles.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'JavaScript', 'HTML/CSS', 'Vue.js', 'UI/UX'],
    cvPath: alexandraCV
  },
  {
    id: 10,
    name: 'Mustafa Radwan',
    role: 'Full Stack Developer',
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    photoBack: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abdulloh&backgroundColor=39484f&mouth=smile&style=circle",
    experience: [
      {
        company: 'Previous Companies',
        position: 'Full Stack Developer',
        years: '4+ years'
      }
    ],
    about: 'Full Stack Developer with extensive experience in web development. Skilled in both frontend and backend technologies with a focus on scalable solutions.',
    location: 'Abu Dhabi, UAE',
    skills: ['React', 'Node.js', 'JavaScript', 'Python', 'MongoDB'],
    cvPath: mustafaCV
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
      setFilteredCandidates(realCandidates);
      return;
    }

    const { query, type } = location.state;
    console.log('Search params:', { query, type });

    if (type === 'all') {
      setFilteredCandidates(realCandidates);
    } else {
      const filtered = realCandidates.filter(candidate =>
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
    let filtered = [...realCandidates];

    // Search query filter
    if (newFilters.searchQuery) {
      const query = newFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(candidate =>
        candidate.name.toLowerCase().includes(query) ||
        candidate.role.toLowerCase().includes(query) ||
        candidate.skills.some(skill => skill.toLowerCase().includes(query))
      );
    }

    // Role filter
    if (newFilters.role !== 'All') {
      filtered = filtered.filter(candidate => 
        candidate.role.includes(newFilters.role)
      );
    }

    // Experience filter
    if (newFilters.experience !== 'All') {
      filtered = filtered.filter(candidate => {
        const years = parseInt(candidate.experience[0].years);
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

    // Skills filter
    if (newFilters.skills.length > 0) {
      filtered = filtered.filter(candidate =>
        newFilters.skills.every(skill =>
          candidate.skills.includes(skill)
        )
      );
    }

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
                  <div className={styles.flipContainer}>
                    <div className={styles.flipper}>
                      <div className={styles.front}>
                        <img 
                          src={candidate.photo} 
                          alt={candidate.name} 
                          className={styles.cardPhoto}
                        />
                      </div>
                      <div className={styles.back}>
                        <img 
                          src={candidate.photoBack} 
                          alt={`${candidate.name} alternative`} 
                          className={styles.cardPhoto}
                        />
                      </div>
                    </div>
                  </div>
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

            <button 
              className={styles.downloadButton}
              onClick={() => window.open(selectedCandidate.cvPath, '_blank')}
            >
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