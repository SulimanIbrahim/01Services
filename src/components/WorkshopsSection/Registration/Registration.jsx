import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import styles from './Registration.module.css';
import { FaUser, FaBuilding, FaFileUpload } from 'react-icons/fa';

const Registration = () => {
  const params = new URLSearchParams(window.location.search);
  const workshopParam = params.get('workshop');
  const workshop = workshopParam ? JSON.parse(decodeURIComponent(workshopParam)) : null;

  const [registrationType, setRegistrationType] = useState('individual');
  const [formData, setFormData] = useState({
    // Individual fields
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    phone: '',
    // Company fields
    companyName: '',
    companyEmail: '',
    participantsCount: '',
    participantsList: null,
    agreeToTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
      setFileName(files[0]?.name || '');
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const templateParams = registrationType === 'individual' 
      ? {
          to_email: 'makki909makki@gmail.com',
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          phone: `+971${formData.phone}`,
          age: formData.age,
          workshop_title: workshop?.title || 'Not specified',
          registration_type: 'Individual'
        }
      : {
          to_email: 'makki909makki@gmail.com',
          from_name: formData.companyName,
          from_email: formData.companyEmail,
          participants_count: formData.participantsCount,
          workshop_title: workshop?.title || 'Not specified',
          registration_type: 'Company',
          file_attached: fileName ? 'Yes' : 'No'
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
          companyName: '',
          companyEmail: '',
          participantsCount: '',
          participantsList: null,
          agreeToTerms: false
        });
        setFileName('');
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

        <div className={styles.registrationToggle}>
          <button
            className={`${styles.toggleButton} ${registrationType === 'individual' ? styles.active : ''}`}
            onClick={() => setRegistrationType('individual')}
          >
            <FaUser /> Individual
          </button>
          <button
            className={`${styles.toggleButton} ${registrationType === 'company' ? styles.active : ''}`}
            onClick={() => setRegistrationType('company')}
          >
            <FaBuilding /> Company
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {registrationType === 'individual' ? (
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
          ) : (
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="companyName">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="companyEmail">Company Email</label>
                <input
                  type="email"
                  id="companyEmail"
                  name="companyEmail"
                  value={formData.companyEmail}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="participantsCount">Number of Participants</label>
                <input
                  type="number"
                  id="participantsCount"
                  name="participantsCount"
                  value={formData.participantsCount}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="participantsList">
                  Participants List (Excel or PDF)
                </label>
                <div className={styles.fileUpload}>
                  <input
                    type="file"
                    id="participantsList"
                    name="participantsList"
                    onChange={handleChange}
                    accept=".xlsx,.xls,.pdf"
                    className={styles.fileInput}
                  />
                  <div className={styles.fileInputWrapper}>
                    <FaFileUpload />
                    <span>{fileName || 'Upload File'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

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