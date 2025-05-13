import React, { useState, useEffect } from 'react';
import { mockWorkshops, mockEvents, formatDate } from '../utils/mockWorkshops';
import './Workshops.css';

const Workshops = () => {
  const [workshops, setWorkshops] = useState([]);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('workshops');
  
  // Fetch workshops and events data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setWorkshops(mockWorkshops);
      setEvents(mockEvents);
      
      // Load registrations from localStorage
      const savedRegistrations = localStorage.getItem('studentRegistrations');
      if (savedRegistrations) {
        setRegistrations(JSON.parse(savedRegistrations));
      }
      
      setLoading(false);
    }, 800);
  }, []);

  // Handle registration for a workshop or event
  const handleRegister = (id, isEvent = false) => {
    const itemType = isEvent ? 'event' : 'workshop';
    const newRegistrations = [...registrations];
    
    // Check if already registered
    const existingRegIndex = newRegistrations.findIndex(
      reg => reg.id === id && reg.type === itemType
    );
    
    if (existingRegIndex >= 0) {
      // Already registered, so unregister
      newRegistrations.splice(existingRegIndex, 1);
    } else {
      // Not registered, add new registration
      newRegistrations.push({
        id,
        type: itemType,
        registeredAt: new Date().toISOString()
      });
    }
    
    // Save to state and localStorage
    setRegistrations(newRegistrations);
    localStorage.setItem('studentRegistrations', JSON.stringify(newRegistrations));
  };
  
  // Check if user is registered for an item
  const isRegistered = (id, isEvent = false) => {
    const itemType = isEvent ? 'event' : 'workshop';
    return registrations.some(reg => reg.id === id && reg.type === itemType);
  };
  
  // Render a workshop card
  const renderWorkshopCard = (workshop) => {
    const registered = isRegistered(workshop.id);
    
    return (
      <div key={workshop.id} className="workshop-card">
        <div className="workshop-header">
          <h3>{workshop.title}</h3>
          <span className={`level-badge ${workshop.level.toLowerCase()}`}>
            {workshop.level}
          </span>
        </div>
        <p className="workshop-description">{workshop.description}</p>
        <div className="workshop-details">
          <div className="detail-item">
            <span className="detail-label">Date:</span>
            <span>{formatDate(workshop.date)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location:</span>
            <span>{workshop.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Instructor:</span>
            <span>{workshop.instructor}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Duration:</span>
            <span>{workshop.duration}</span>
          </div>
        </div>
        
        {workshop.prerequisites && workshop.prerequisites.length > 0 && (
          <div className="prerequisites">
            <span className="detail-label">Prerequisites:</span>
            <ul>
              {workshop.prerequisites.map((prereq, index) => (
                <li key={index}>{prereq}</li>
              ))}
            </ul>
          </div>
        )}
        
        <button 
          className={`register-button ${registered ? 'registered' : ''}`}
          onClick={() => handleRegister(workshop.id)}
        >
          {registered ? 'Unregister' : 'Register'}
        </button>
      </div>
    );
  };
  
  // Render an event card
  const renderEventCard = (event) => {
    const registered = isRegistered(event.id, true);
    
    return (
      <div key={event.id} className="event-card">
        <div className="event-header">
          <h3>{event.title}</h3>
          <span className="event-type">{event.type}</span>
        </div>
        <p className="event-description">{event.description}</p>
        <div className="event-details">
          <div className="detail-item">
            <span className="detail-label">Date:</span>
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location:</span>
            <span>{event.location}</span>
          </div>
        </div>
        
        <button 
          className={`register-button ${registered ? 'registered' : ''}`}
          onClick={() => handleRegister(event.id, true)}
        >
          {registered ? 'Unregister' : 'Register'}
        </button>
      </div>
    );
  };

  return (
    <div className="workshops-container">
      <h2>Workshops & Events</h2>
      <p className="workshops-subtitle">Register for upcoming workshops and events at 42 Network</p>
      
      <div className="tabs">
        <button 
          className={`tab-button ${activeTab === 'workshops' ? 'active' : ''}`}
          onClick={() => setActiveTab('workshops')}
        >
          Workshops
        </button>
        <button 
          className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events
        </button>
        <button 
          className={`tab-button ${activeTab === 'registered' ? 'active' : ''}`}
          onClick={() => setActiveTab('registered')}
        >
          My Registrations
        </button>
      </div>
      
      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      ) : (
        <div className="content-container">
          {activeTab === 'workshops' && (
            <>
              <h3 className="section-title">Upcoming Workshops</h3>
              <div className="workshop-list">
                {workshops.map(workshop => renderWorkshopCard(workshop))}
              </div>
            </>
          )}
          
          {activeTab === 'events' && (
            <>
              <h3 className="section-title">Upcoming Events</h3>
              <div className="event-list">
                {events.map(event => renderEventCard(event))}
              </div>
            </>
          )}
          
          {activeTab === 'registered' && (
            <>
              <h3 className="section-title">My Registrations</h3>
              {registrations.length === 0 ? (
                <p className="no-registrations">You haven't registered for any workshops or events yet.</p>
              ) : (
                <div className="registered-items">
                  <h4>Workshops</h4>
                  <div className="workshop-list">
                    {workshops
                      .filter(workshop => isRegistered(workshop.id))
                      .map(workshop => renderWorkshopCard(workshop))}
                  </div>
                  
                  <h4>Events</h4>
                  <div className="event-list">
                    {events
                      .filter(event => isRegistered(event.id, true))
                      .map(event => renderEventCard(event))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Workshops;
