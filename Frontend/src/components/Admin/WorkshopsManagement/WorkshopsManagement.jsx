import React, { useState } from 'react';
import { FaCalendarAlt, FaEdit, FaTrash, FaUsers, FaPlus, FaTimes, FaFilter } from 'react-icons/fa';
import styles from './WorkshopsManagement.module.css';

const WorkshopsManagement = () => {
  const [activeTab, setActiveTab] = useState('internal');
  const [showForm, setShowForm] = useState(false);
  const [editingWorkshop, setEditingWorkshop] = useState(null);
  const [viewingParticipants, setViewingParticipants] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    capacity: '',
    description: '',
    type: 'internal'
  });
  
  // Mock data for workshops
  const [workshops, setWorkshops] = useState([
    {
      id: 1,
      title: "Introduction to React",
      date: "2025-05-20",
      time: "10:00 - 13:00",
      location: "Innovation Hub, Building A",
      capacity: 25,
      registered: 18,
      description: "Learn the basics of React and build your first component-based application.",
      type: "internal"
    },
    {
      id: 2,
      title: "Advanced JavaScript Patterns",
      date: "2025-05-25",
      time: "14:00 - 17:00",
      location: "Tech Lab, Floor 3",
      capacity: 20,
      registered: 20,
      description: "Explore advanced JavaScript patterns and techniques for modern web development.",
      type: "internal"
    },
    {
      id: 3,
      title: "AI in Business: Practical Applications",
      date: "2025-06-05",
      time: "09:00 - 16:00",
      location: "Dubai Business Center",
      capacity: 50,
      registered: 32,
      description: "A full-day workshop on implementing AI solutions in business contexts.",
      type: "external"
    },
    {
      id: 4,
      title: "Blockchain Development Fundamentals",
      date: "2025-06-10",
      time: "13:00 - 17:00",
      location: "Virtual (Zoom)",
      capacity: 100,
      registered: 45,
      description: "Learn the fundamentals of blockchain technology and start building decentralized applications.",
      type: "external"
    }
  ]);
  
  // Mock data for participants
  const mockParticipants = {
    1: [
      { id: 1, name: "Ahmed Hassan", email: "ahmed@example.com", company: "Student", registered: "2025-05-01" },
      { id: 2, name: "Fatima Ali", email: "fatima@example.com", company: "Student", registered: "2025-05-02" },
      { id: 3, name: "Mohammed Khalid", email: "mohammed@example.com", company: "Student", registered: "2025-05-03" }
    ],
    2: [
      { id: 4, name: "Sara Ahmed", email: "sara@example.com", company: "Student", registered: "2025-05-01" },
      { id: 5, name: "Omar Saeed", email: "omar@example.com", company: "Student", registered: "2025-05-04" }
    ],
    3: [
      { id: 6, name: "Layla Mansour", email: "layla@company.com", company: "Tech Solutions", registered: "2025-05-10" },
      { id: 7, name: "Khalid Al Zaabi", email: "khalid@company.com", company: "Future Innovations", registered: "2025-05-11" }
    ],
    4: [
      { id: 8, name: "Noor Al Hashemi", email: "noor@company.com", company: "Digital Systems", registered: "2025-05-15" },
      { id: 9, name: "Zainab Ali", email: "zainab@company.com", company: "AI Solutions", registered: "2025-05-16" }
    ]
  };
  
  // Filter workshops by type
  const filteredWorkshops = workshops.filter(workshop => workshop.type === activeTab);
  
  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingWorkshop) {
      // Update existing workshop
      setWorkshops(workshops.map(workshop => 
        workshop.id === editingWorkshop.id 
          ? { ...formData, id: workshop.id, registered: workshop.registered } 
          : workshop
      ));
    } else {
      // Add new workshop
      const newWorkshop = {
        ...formData,
        id: workshops.length + 1,
        registered: 0
      };
      setWorkshops([...workshops, newWorkshop]);
    }
    
    // Reset form and state
    handleCloseForm();
  };
  
  // Handle opening the form for editing
  const handleEdit = (workshop) => {
    setEditingWorkshop(workshop);
    setFormData({
      ...workshop
    });
    setShowForm(true);
  };
  
  // Handle deleting a workshop
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this workshop?')) {
      setWorkshops(workshops.filter(workshop => workshop.id !== id));
    }
  };
  
  // Close form and reset
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingWorkshop(null);
    setFormData({
      title: '',
      date: '',
      time: '',
      location: '',
      capacity: '',
      description: '',
      type: activeTab
    });
  };
  
  // Show participants for a workshop
  const handleViewParticipants = (workshopId) => {
    setViewingParticipants(workshopId);
  };
  
  // Close participants view
  const handleCloseParticipants = () => {
    setViewingParticipants(null);
  };

  return (
    <div className={styles.workshopsContainer}>
      <h1 className={styles.pageTitle}>Workshops Management</h1>
      
      <div className={styles.tabsContainer}>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabButton} ${activeTab === 'internal' ? styles.activeTab : ''}`} 
            onClick={() => setActiveTab('internal')}
          >
            Internal Workshops
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'external' ? styles.activeTab : ''}`} 
            onClick={() => setActiveTab('external')}
          >
            External Workshops
          </button>
        </div>
        
        <button 
          className={styles.addButton}
          onClick={() => {
            setFormData({ ...formData, type: activeTab });
            setShowForm(true);
          }}
        >
          <FaPlus /> Add Workshop
        </button>
      </div>
      
      {filteredWorkshops.length === 0 ? (
        <div className={styles.emptyState}>
          <FaCalendarAlt className={styles.emptyIcon} />
          <h3>No {activeTab} workshops found</h3>
          <p>Click "Add Workshop" to create a new workshop</p>
        </div>
      ) : (
        <div className={styles.workshopGrid}>
          {filteredWorkshops.map(workshop => (
            <div key={workshop.id} className={styles.workshopCard}>
              <div className={styles.workshopHeader}>
                <h3 className={styles.workshopTitle}>{workshop.title}</h3>
                <div className={styles.workshopActions}>
                  <button 
                    className={styles.actionButton}
                    onClick={() => handleEdit(workshop)}
                  >
                    <FaEdit />
                  </button>
                  <button 
                    className={styles.actionButton}
                    onClick={() => handleDelete(workshop.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              
              <div className={styles.workshopDetails}>
                <div className={styles.detailItem}>
                  <strong>Date:</strong> {workshop.date}
                </div>
                <div className={styles.detailItem}>
                  <strong>Time:</strong> {workshop.time}
                </div>
                <div className={styles.detailItem}>
                  <strong>Location:</strong> {workshop.location}
                </div>
                <div className={styles.detailItem}>
                  <strong>Capacity:</strong> {workshop.registered}/{workshop.capacity}
                </div>
              </div>
              
              <p className={styles.workshopDescription}>{workshop.description}</p>
              
              <div className={styles.registrationBar}>
                <div 
                  className={styles.registrationProgress} 
                  style={{ width: `${(workshop.registered / workshop.capacity) * 100}%` }}
                ></div>
              </div>
              
              <button 
                className={styles.participantsButton}
                onClick={() => handleViewParticipants(workshop.id)}
              >
                <FaUsers /> View Participants ({workshop.registered})
              </button>
            </div>
          ))}
        </div>
      )}
      
      {/* Workshop Form Modal */}
      {showForm && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>{editingWorkshop ? 'Edit Workshop' : 'Add New Workshop'}</h2>
              <button 
                className={styles.closeButton}
                onClick={handleCloseForm}
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className={styles.workshopForm}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="title">Workshop Title</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="date">Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="time">Time</label>
                  <input
                    type="text"
                    id="time"
                    name="time"
                    placeholder="e.g. 10:00 - 13:00"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="location">Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="capacity">Capacity</label>
                  <input
                    type="number"
                    id="capacity"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleInputChange}
                    min="1"
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="type">Workshop Type</label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="internal">Internal</option>
                    <option value="external">External</option>
                  </select>
                </div>
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  required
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
                  {editingWorkshop ? 'Update Workshop' : 'Create Workshop'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Participants Modal */}
      {viewingParticipants && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Workshop Participants</h2>
              <button 
                className={styles.closeButton}
                onClick={handleCloseParticipants}
              >
                <FaTimes />
              </button>
            </div>
            
            <div className={styles.participantsContent}>
              {mockParticipants[viewingParticipants]?.length > 0 ? (
                <table className={styles.participantsTable}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Company/Institution</th>
                      <th>Registration Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockParticipants[viewingParticipants].map(participant => (
                      <tr key={participant.id}>
                        <td>{participant.name}</td>
                        <td>{participant.email}</td>
                        <td>{participant.company}</td>
                        <td>{participant.registered}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className={styles.emptyParticipants}>
                  <p>No participants registered for this workshop yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkshopsManagement;
