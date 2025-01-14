import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import styles from './Registration.module.css';

const Registration = () => {
  const params = new URLSearchParams(window.location.search);
  const workshopParam = params.get('workshop');
  const workshop = workshopParam ? JSON.parse(decodeURIComponent(workshopParam)) : null;

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    phone: '',
    agreeToTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const templateParams = {
      to_email: 'makki909makki@gmail.com',
      from_name: `${formData.firstName} ${formData.lastName}`,
      from_email: formData.email,
      phone: `+971${formData.phone}`,
      age: formData.age,
      workshop_title: workshop?.title || 'Not specified',
      message: `
        New Workshop Registration:
        Name: ${formData.firstName} ${formData.lastName}
        Email: ${formData.email}
        Phone: +971${formData.phone}
        Age: ${formData.age}
        Workshop: ${workshop?.title || 'Not specified'}
        
        Registration Details:
        Workshop Title: ${workshop?.title}
      `
    };

    try {
      const response = await emailjs.send(
        'service_w7k49el',
        'template_kceayvf',
        templateParams,
        'ID_fELV_UDYgNRNWD'
      );

      if (response.status === 200) {
        setSubmitStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          age: '',
          phone: '',
          agreeToTerms: false
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }

    setIsSubmitting(false);
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.formWrapper}>
        <div className={styles.formHeader}>
          <h1>Workshop Registration</h1>
          {workshop && <p>Registering for: {workshop.title}</p>}
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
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
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="1"
                max="100"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone Number</label>
              <div className={styles.phoneInput}>
                <span className={styles.countryCode}>+971</span>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{9}"
                  placeholder="5X XXXX XXX"
                />
              </div>
            </div>
          </div>

          <div className={styles.termsGroup}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                required
              />
              <span>I agree to the Terms and Conditions</span>
            </label>
          </div>

          <button 
            type="submit" 
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Register Now'}
          </button>

          {submitStatus === 'success' && (
            <div className={styles.successMessage}>
              Registration successful! Check your email for confirmation.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className={styles.errorMessage}>
              Something went wrong. Please try again.
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Registration; 