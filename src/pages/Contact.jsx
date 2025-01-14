import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await emailjs.send(
        'service_w7k49el',
        'template_kceayvf',
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'makki909makki@gmail.com'
        },
        'ID_fELV_UDYgNRNWD'
      );

      if (response.status === 200) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className={styles.contactContainer}>
      <div className={styles.hero}>
        <h1>Contact Us</h1>
        <p>Get in touch with our team</p>
      </div>

      <div className={styles.contactContent}>
        <div className={styles.contactInfo}>
          <h2>Let's Connect</h2>
          <p>Have questions? We'd love to hear from you.</p>
          
          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <FaEnvelope />
              <div>
                <h3>Email</h3>
                <p>info@01services.com</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <FaPhone />
              <div>
                <h3>Phone</h3>
                <p>+971 XX XXX XXXX</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <FaMapMarkerAlt />
              <div>
                <h3>Location</h3>
                <p>Abu Dhabi, UAE</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.contactForm}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Send Message
          </button>

          {status === 'success' && (
            <div className={styles.successMessage}>
              Message sent successfully!
            </div>
          )}
          {status === 'error' && (
            <div className={styles.errorMessage}>
              Failed to send message. Please try again.
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact; 