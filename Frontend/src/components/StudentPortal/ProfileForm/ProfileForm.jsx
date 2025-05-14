import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { countries } from '../utils/countries';
import './ProfileForm.css';

const ProfileForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    nationality: '',
    phone: '',
    education: '',
    years_of_experience: '',
    specialization: '',
    DOB: '',
    skills: [],
    CV: null,
    Photo: null
  });
  
  // Track saved profile data (would come from an API in real implementation)
  const [savedProfile, setSavedProfile] = useState(null);
  
  // Education options
  const educationOptions = [
    'Bachelor Degree',
    'Master Degree',
    'PhD',
    'Diploma',
    'High School',
    'Self Taught',
    'Bootcamp',
    'Technical Certificate',
    'Associate Degree',
    'Professional Course'
  ];
  
  // Specialization options
  const specializationOptions = [
    'Frontend Development',
    'Backend Development',
    'Full Stack Development',
    'Mobile Development',
    'UI/UX Design',
    'DevOps Engineering',
    'Cloud Computing',
    'Database Administration',
    'Network Engineering',
    'Cybersecurity',
    'Data Science',
    'Machine Learning Engineering',
    'AI Engineering',
    'AI Instructor',
    'Blockchain Development',
    'Game Development',
    'IoT Development',
    'AR/VR Development',
    'QA & Testing',
    'Technical Writing',
    'Systems Administration',
    'Product Management',
    'Embedded Systems',
    'Computer Vision'
  ];
  
  // Available skills for selection
  const availableSkills = [
    // Programming Languages
    'JavaScript', 'Python', 'Java', 'C#', 'C++', 'C', 'TypeScript',
    'PHP', 'Swift', 'Kotlin', 'Go', 'Rust', 'Ruby', 'Scala', 'R', 
    'Objective-C', 'Shell Scripting', 'Perl', 'Haskell', 'Matlab',
    
    // Frontend
    'React', 'Angular', 'Vue.js', 'Next.js', 'HTML5', 'CSS3', 'SASS/SCSS',
    'Redux', 'Webpack', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'jQuery',
    'GraphQL Client', 'Responsive Design', 'Progressive Web Apps',
    
    // Backend
    'Node.js', 'Express.js', 'Django', 'Flask', 'Spring Boot', 'Laravel',
    'ASP.NET Core', 'Ruby on Rails', 'FastAPI', 'Symfony', 'NestJS',
    'GraphQL Server', 'REST API', 'gRPC', 'WebSockets',
    
    // Databases
    'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite',
    'Oracle', 'Microsoft SQL Server', 'Firebase', 'DynamoDB', 'Cassandra',
    'Neo4j', 'ElasticSearch', 'Couchbase', 'InfluxDB',
    
    // DevOps & Cloud
    'Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Azure', 'Google Cloud',
    'CI/CD', 'Terraform', 'Ansible', 'Prometheus', 'Grafana', 'ELK Stack',
    'GitHub Actions', 'GitLab CI', 'Linux Administration',
    
    // AI & ML
    'Machine Learning', 'Deep Learning', 'Natural Language Processing',
    'Computer Vision', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn',
    'Data Mining', 'Neural Networks', 'OpenCV', 'NLTK', 'Reinforcement Learning',
    
    // Data
    'Data Science', 'Data Analysis', 'Data Visualization', 'Big Data',
    'ETL', 'Apache Spark', 'Apache Kafka', 'Data Warehousing',
    'Power BI', 'Tableau', 'Pandas', 'NumPy', 'Jupyter Notebooks',
    
    // Mobile
    'iOS Development', 'Android Development', 'React Native', 'Flutter',
    'Xamarin', 'Swift UI', 'Jetpack Compose', 'Mobile UI Design',
    
    // Security
    'Cybersecurity', 'Network Security', 'Ethical Hacking', 'Cryptography',
    'Security Auditing', 'Penetration Testing', 'OWASP',
    
    // Design & UX
    'UI Design', 'UX Research', 'Wireframing', 'Prototyping',
    'Adobe XD', 'Figma', 'Sketch', 'User Testing', 'Accessibility',
    
    // Other
    'Agile Methodologies', 'Scrum', 'Project Management', 'Technical Writing',
    'Blockchain', 'AR/VR Development', 'IoT', 'Embedded Systems',
    'Microservices Architecture', 'Serverless Architecture'
  ].sort();

  // Handle input change for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  // Handle skills selection (multiselect)
  const handleSkillChange = (e) => {
    const { options } = e.target;
    const selectedSkills = Array.from(options)
      .filter(option => option.selected)
      .map(option => option.value);
    
    setFormData({
      ...formData,
      skills: selectedSkills
    });
  };
  
  // Handle file upload
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({
      ...formData,
      [name]: files[0]
    });
  };
  
  // Submit form data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    
    try {
      // Simply use filenames without uploading actual files
      const cvPath = formData.CV ? formData.CV.name : 'default-cv.pdf';
      const photoPath = formData.Photo ? formData.Photo.name : 'default-photo.jpg';
      
      console.log('Using file paths:', { cvPath, photoPath });

      // Prepare candidate data with file names
      const candidateData = {
        name: formData.name,
        email: formData.email,
        nationality: formData.nationality,
        phone: formData.phone,
        education: formData.education,
        years_of_experience: parseInt(formData.years_of_experience) || 0,
        specialization: formData.specialization,
        DOB: formData.DOB,
        CVPath: cvPath,
        skills: formData.skills,
        Photo: photoPath,
        PhotoBack: photoPath
      };
      // Upload files
        const cvFile = formData.CV;
        const candidate = new FormData();
        candidate.append('data', JSON.stringify(candidateData));
        candidate.append('file', cvFile);
        const response = await fetch('https://localhost/api/create_candidate', {
          method: 'POST',
          body: candidate
        });
        if (!response.ok) {
          console.log('Failed to upload CV:', response);
          throw new Error('Failed to upload CV');
        }
        const cvData = await response.json();
        console.log('CV uploaded successfully:', cvData);
      
      if (response.ok) {
        console.log('Server response:', response);
        
        if (response.status === 'ok') {
          setSuccess(true);
          setError('');
          setSavedProfile(response.data);
          
          // Redirect to workshops
          setTimeout(() => {
            navigate('/student/workshops');
          }, 2000);
        } else {
          // API returned an error
          setError(response.error || 'Unknown error occurred');
          setSuccess(false);
        }
      } else {
        // Not OK status (non-2xx)
        throw new Error('Server returned non-2xx status');
      }
    } catch (err) {
      console.error('Profile submission error:', err);
      setError(`Failed to submit profile: ${err.message}`);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-form-container">
      <h2>Submit Your Information</h2>
      <p className="profile-subtitle">Please fill in the following details to complete your 42 student profile</p>
      
      {error && <div className="profile-error-message">{error}</div>}
      {success && <div className="profile-success-message">Profile submitted successfully! Redirecting...</div>}
      
      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-section">
          <h3>Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nationality">Nationality</label>
              <select
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                required
                disabled={loading}
                className="form-select"
              >
                <option value="">-- Select Nationality --</option>
                {countries.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="DOB">Date of Birth</label>
              <input
                type="date"
                id="DOB"
                name="DOB"
                value={formData.DOB}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
            </div>
          </div>
        </div>
        
        <div className="form-section">
          <h3>Professional Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="education">Education</label>
              <select
                id="education"
                name="education"
                value={formData.education}
                onChange={handleInputChange}
                required
                disabled={loading}
                className="form-select"
              >
                <option value="">-- Select Education Level --</option>
                {educationOptions.map(education => (
                  <option key={education} value={education}>{education}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="years_of_experience">Years of Experience</label>
              <input
                type="number"
                id="years_of_experience"
                name="years_of_experience"
                value={formData.years_of_experience}
                onChange={handleInputChange}
                required
                disabled={loading}
                min="0"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="specialization">Specialization</label>
              <select
                id="specialization"
                name="specialization"
                value={formData.specialization}
                onChange={handleInputChange}
                required
                disabled={loading}
                className="form-select"
              >
                <option value="">-- Select Specialization --</option>
                {specializationOptions.map(specialization => (
                  <option key={specialization} value={specialization}>{specialization}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="skills">Skills (Hold Ctrl/Cmd to select multiple)</label>
              <select
                multiple
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleSkillChange}
                required
                disabled={loading}
                className="skills-select"
              >
                {availableSkills.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="CV">Upload CV (PDF or DOCX)</label>
              <input
                type="file"
                id="CV"
                name="CV"
                onChange={handleFileChange}
                required
                disabled={loading}
                accept=".pdf,.docx"
                className="file-input"
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Photo Documents</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="Photo">Photo (Passport size)</label>
                <input
                  type="file"
                  id="Photo"
                  name="Photo"
                  onChange={handleFileChange}
                  disabled={loading}
                  accept=".jpg,.jpeg,.png"
                  className="file-input"
                />
                <small className="form-text">Upload a passport-sized photo (optional, default will be used if not provided)</small>
              </div>
            </div>
          </div>
        </div>
        
        <div className="form-actions">
          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Updating...' : 'Update'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
