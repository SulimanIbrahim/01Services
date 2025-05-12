import React, { useState } from 'react';
import { FaCodeBranch, FaEdit, FaTrash, FaEye, FaFilter, FaStar, FaPlus, FaTimes } from 'react-icons/fa';
import styles from './ProjectsManagement.module.css';

const ProjectsManagement = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showProjectDetails, setShowProjectDetails] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    technologies: '',
    candidateId: '',
    candidateName: '',
    submissionDate: '',
    status: 'pending',
    feedback: ''
  });
  
  // Mock data for projects
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "E-commerce Product Catalog",
      description: "A React-based product catalog with filtering and sorting capabilities. Implements responsive design and optimized state management.",
      technologies: ["React", "Redux", "CSS Modules"],
      candidateId: "C1001",
      candidateName: "Ahmed Hassan",
      submissionDate: "2025-04-28",
      status: "approved",
      feedback: "Excellent work! Clean code structure and great attention to responsive design.",
      repository: "https://github.com/ahmedhassan/ecommerce-catalog",
      preview: "https://ecommerce-catalog-demo.netlify.app"
    },
    {
      id: 2,
      name: "Task Management Dashboard",
      description: "A full-stack task management application with user authentication, task creation, assignment, and tracking features.",
      technologies: ["Node.js", "Express", "MongoDB", "React"],
      candidateId: "C1002",
      candidateName: "Fatima Al Zaabi",
      submissionDate: "2025-05-02",
      status: "pending",
      feedback: "",
      repository: "https://github.com/fatimaz/task-manager",
      preview: "https://task-manager-demo.netlify.app"
    },
    {
      id: 3,
      name: "Weather Forecast Application",
      description: "A weather application that fetches data from OpenWeatherMap API and displays current weather and 5-day forecast.",
      technologies: ["JavaScript", "API Integration", "CSS Grid"],
      candidateId: "C1003",
      candidateName: "Mohammed Al Qasimi",
      submissionDate: "2025-05-05",
      status: "rejected",
      feedback: "The application has several bugs in the forecast display. API error handling needs improvement.",
      repository: "https://github.com/mohammedq/weather-app",
      preview: "https://weather-forecast-app-demo.netlify.app"
    },
    {
      id: 4,
      name: "Fitness Tracking Mobile App",
      description: "A React Native app for tracking workouts, nutrition, and fitness goals. Includes data visualization and progress tracking.",
      technologies: ["React Native", "Firebase", "Chart.js"],
      candidateId: "C1004",
      candidateName: "Layla Abdullah",
      submissionDate: "2025-05-08",
      status: "approved",
      feedback: "Great UI/UX design and smooth performance. The firebase integration is well-implemented.",
      repository: "https://github.com/laylaabdullah/fitness-tracker",
      preview: "https://expo.dev/@laylaab/fitness-tracker"
    }
  ]);
  
  // Filter projects by status
  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.status === activeTab);
  
  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  // Handle technologies input (convert comma-separated string to array)
  const handleTechnologiesChange = (e) => {
    const techs = e.target.value;
    setFormData({
      ...formData,
      technologies: techs
    });
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert technologies string to array
    const techArray = formData.technologies.split(',').map(tech => tech.trim());
    
    if (editingProject) {
      // Update existing project
      setProjects(projects.map(project => 
        project.id === editingProject.id 
          ? { 
              ...formData, 
              id: project.id, 
              technologies: techArray,
              repository: project.repository || '',
              preview: project.preview || ''
            } 
          : project
      ));
    } else {
      // Add new project
      const newProject = {
        ...formData,
        id: projects.length + 1,
        technologies: techArray,
        repository: '',
        preview: ''
      };
      setProjects([...projects, newProject]);
    }
    
    // Reset form and state
    handleCloseForm();
  };
  
  // Handle deleting a project
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(project => project.id !== id));
    }
  };
  
  // Handle opening the form for editing
  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      ...project,
      technologies: project.technologies.join(', ')
    });
    setShowForm(true);
  };
  
  // Close form and reset
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProject(null);
    setFormData({
      name: '',
      description: '',
      technologies: '',
      candidateId: '',
      candidateName: '',
      submissionDate: '',
      status: 'pending',
      feedback: ''
    });
  };
  
  // View project details
  const handleViewProject = (project) => {
    setShowProjectDetails(project);
  };
  
  // Close project details
  const handleCloseDetails = () => {
    setShowProjectDetails(null);
  };

  return (
    <div className={styles.projectsContainer}>
      <h1 className={styles.pageTitle}>Projects Management</h1>
      
      <div className={styles.tabsContainer}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabButton} ${activeTab === 'all' ? styles.activeTab : ''}`} 
            onClick={() => setActiveTab('all')}
          >
            All Projects
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'pending' ? styles.activeTab : ''}`} 
            onClick={() => setActiveTab('pending')}
          >
            Pending Review
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'approved' ? styles.activeTab : ''}`} 
            onClick={() => setActiveTab('approved')}
          >
            Approved
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'rejected' ? styles.activeTab : ''}`} 
            onClick={() => setActiveTab('rejected')}
          >
            Rejected
          </button>
        </div>
        
        <button 
          className={styles.addButton}
          onClick={() => setShowForm(true)}
        >
          <FaPlus /> Add Project
        </button>
      </div>
      
      {filteredProjects.length === 0 ? (
        <div className={styles.emptyState}>
          <FaCodeBranch className={styles.emptyIcon} />
          <h3>No projects found in this category</h3>
          <p>Projects will appear here once they are submitted by candidates</p>
        </div>
      ) : (
        <div className={styles.projectGrid}>
          {filteredProjects.map(project => (
            <div key={project.id} className={styles.projectCard}>
              <div className={`${styles.statusBadge} ${styles[project.status]}`}>
                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
              </div>
              
              <div className={styles.projectHeader}>
                <h3 className={styles.projectTitle}>{project.name}</h3>
                <div className={styles.projectActions}>
                  <button 
                    className={styles.actionButton}
                    onClick={() => handleViewProject(project)}
                    title="View Details"
                  >
                    <FaEye />
                  </button>
                  <button 
                    className={styles.actionButton}
                    onClick={() => handleEdit(project)}
                    title="Edit Project"
                  >
                    <FaEdit />
                  </button>
                  <button 
                    className={styles.actionButton}
                    onClick={() => handleDelete(project.id)}
                    title="Delete Project"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              
              <div className={styles.candidateInfo}>
                <div>Submitted by: <strong>{project.candidateName}</strong></div>
                <div>Candidate ID: <strong>{project.candidateId}</strong></div>
                <div>Date: <strong>{project.submissionDate}</strong></div>
              </div>
              
              <p className={styles.projectDescription}>{project.description}</p>
              
              <div className={styles.technologiesContainer}>
                {project.technologies.map((tech, index) => (
                  <span key={index} className={styles.technologyTag}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <button 
                className={styles.viewDetailsButton}
                onClick={() => handleViewProject(project)}
              >
                View Full Details
              </button>
            </div>
          ))}
        </div>
      )}
      
      {/* Project Details Modal */}
      {showProjectDetails && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Project Details</h2>
              <button 
                className={styles.closeButton}
                onClick={handleCloseDetails}
              >
                <FaTimes />
              </button>
            </div>
            
            <div className={styles.projectDetails}>
              <div className={styles.detailsHeader}>
                <h3>{showProjectDetails.name}</h3>
                <div className={`${styles.statusBadge} ${styles[showProjectDetails.status]}`}>
                  {showProjectDetails.status.charAt(0).toUpperCase() + showProjectDetails.status.slice(1)}
                </div>
              </div>
              
              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <strong>Candidate Name:</strong> {showProjectDetails.candidateName}
                </div>
                <div className={styles.detailItem}>
                  <strong>Candidate ID:</strong> {showProjectDetails.candidateId}
                </div>
                <div className={styles.detailItem}>
                  <strong>Submission Date:</strong> {showProjectDetails.submissionDate}
                </div>
              </div>
              
              <div className={styles.detailSection}>
                <h4>Description</h4>
                <p>{showProjectDetails.description}</p>
              </div>
              
              <div className={styles.detailSection}>
                <h4>Technologies</h4>
                <div className={styles.technologiesContainer}>
                  {showProjectDetails.technologies.map((tech, index) => (
                    <span key={index} className={styles.technologyTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className={styles.detailSection}>
                <h4>Links</h4>
                <div className={styles.linksContainer}>
                  {showProjectDetails.repository && (
                    <a 
                      href={showProjectDetails.repository} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.projectLink}
                    >
                      <FaCodeBranch /> Repository
                    </a>
                  )}
                  
                  {showProjectDetails.preview && (
                    <a 
                      href={showProjectDetails.preview} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.projectLink}
                    >
                      <FaEye /> Live Preview
                    </a>
                  )}
                </div>
              </div>
              
              <div className={styles.detailSection}>
                <h4>Feedback / Review</h4>
                {showProjectDetails.feedback ? (
                  <p>{showProjectDetails.feedback}</p>
                ) : (
                  <p className={styles.noFeedback}>No feedback provided yet</p>
                )}
              </div>
              
              <div className={styles.detailsActions}>
                <button 
                  className={styles.editButton}
                  onClick={() => {
                    handleEdit(showProjectDetails);
                    handleCloseDetails();
                  }}
                >
                  <FaEdit /> Edit Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Project Form Modal */}
      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>{editingProject ? 'Edit Project' : 'Add New Project'}</h2>
              <button 
                className={styles.closeButton}
                onClick={handleCloseForm}
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className={styles.projectForm}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Project Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="candidateId">Candidate ID</label>
                  <input
                    type="text"
                    id="candidateId"
                    name="candidateId"
                    value={formData.candidateId}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="candidateName">Candidate Name</label>
                  <input
                    type="text"
                    id="candidateName"
                    name="candidateName"
                    value={formData.candidateName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="submissionDate">Submission Date</label>
                  <input
                    type="date"
                    id="submissionDate"
                    name="submissionDate"
                    value={formData.submissionDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="pending">Pending Review</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="description">Project Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  required
                ></textarea>
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="technologies">Technologies (comma-separated)</label>
                <input
                  type="text"
                  id="technologies"
                  name="technologies"
                  placeholder="React, Node.js, MongoDB"
                  value={formData.technologies}
                  onChange={handleTechnologiesChange}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="feedback">Feedback / Review</label>
                <textarea
                  id="feedback"
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Optional feedback or review comments"
                ></textarea>
              </div>
              
              <div className={styles.formActions}>
                <button 
                  type="button" 
                  className={styles.cancelButton}
                  onClick={handleCloseForm}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className={styles.submitButton}
                >
                  {editingProject ? 'Update Project' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsManagement;
