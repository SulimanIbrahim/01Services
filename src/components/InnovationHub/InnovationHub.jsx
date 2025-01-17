import React, { useState, useRef } from 'react';
import styles from './InnovationHub.module.css';
import tahliliTeam from '../../assets/idea-1-innovators-1.png';
import ecoTripTeam from '../../assets/idea-2-innovators.png';
import eyalnaTeam from '../../assets/idea-2-innovators.png';
import tahliliVideo from '../../assets/Tahlili.mp4';
import ecoTripVideo from '../../assets/EcoTrip.mp4';
import eyalnaVideo from '../../assets/EyalnaVid.mp4';
import backgroundVideo from '../../assets/42.mp4';
import emailjs from '@emailjs/browser';

const InnovationHub = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const form = useRef();
  const [submitStatus, setSubmitStatus] = useState('');

  const projects = [
    {
      id: 1,
      title: "TAHLILI APP",
      tagline: "Redefining Personal Health Management",
      description: "Tahlili redefines personal health management by offering more than just an interpretation of medical test results...",
      demoVideo: tahliliVideo,
      teamImage: tahliliTeam,
      skills: ["C, C++, Python, JavaScript", "Web Frameworks (Django)", "AI in Healthcare"],
      innovators: [
        {
          name: "Ahmed Salem",
          role: "Lead Developer",
          photo: tahliliTeam,
          linkedin: "linkedin.com/ahmed",
          github: "github.com/ahmed"
        },
        {
          name: "Suliman Ibrahim",
          role: "AI Engineer",
          photo: tahliliTeam,
          linkedin: "linkedin.com/suliman",
          github: "github.com/suliman"
        }
      ],
      category: "Healthcare",
      status: "In Development",
      color: "#155f5d"
    },
    {
      id: 2,
      title: "ECO TRIP APP",
      tagline: "Where Travel Meets Sustainability",
      description: "Eco Trip redefines travel by intertwining it with sustainability...",
      demoVideo: ecoTripVideo,
      teamImage: ecoTripTeam,
      skills: ["AI Integration", "UX Design", "Full Stack Development"],
      innovators: ["Anas Ajaanan", "Abdullo Rashidov", "Zubaydullo Abdurakhmonov"],
      category: "Travel & Sustainability",
      status: "Active",
      color: "#4CAF50"
    },
    {
      id: 3,
      title: "EYALNA",
      tagline: "Discovering Childhood in a Digital World",
      description: "Eyalna emerges from the 42 Abu Dhabi community as a beacon of innovation in child development...",
      demoVideo: eyalnaVideo,
      teamImage: eyalnaTeam,
      skills: ["Business Intelligence", "AI and Blockchain", "Full Stack Development"],
      innovators: ["Simon Zerisenay", "Yonatan Moges", "Abdul Aziz Taro", "Imran Mustafa"],
      category: "Education",
      status: "In Progress",
      color: "#9C27B0"
    }
  ];

  const handleContactClick = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSubmitStatus('sending');

    emailjs.sendForm(
      'service_w7k49el', // Replace with your EmailJS service ID
      'template_kceayvf', // Replace with your EmailJS template ID
      form.current,
      'ID_fELV_UDYgNRNWD' // Replace with your EmailJS public key
    )
      .then((result) => {
        setSubmitStatus('success');
        form.current.reset();
        setTimeout(() => setSubmitStatus(''), 5000);
      }, (error) => {
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus(''), 5000);
      });
  };

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.videoBackground}>
          <video autoPlay loop muted playsInline>
            <source src={backgroundVideo} type="video/mp4" />
          </video>
          <div className={styles.videoOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.glowingTitle}>INNOVATION HUB</h1>
          <p className={styles.subtitle}>Where Code Meets Creativity</p>
          <div className={styles.techBadges}>
            <span>AI & ML</span>
            <span>Blockchain</span>
            <span>Web3</span>
            <span>IoT</span>
          </div>
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>15+</span>
              <p>Innovative Projects</p>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>50+</span>
              <p>Tech Innovators</p>
            </div>
            <div className={styles.divider}></div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>3</span>
              <p>Tech Domains</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.projectsSection}>
        <div className={styles.projectsGrid}>
          {projects.map(project => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectHeader}>
                <h3>{project.title}</h3>
                <p className={styles.tagline}>{project.tagline}</p>
              </div>
              <div className={styles.projectBody}>
                <div className={styles.demoVideo}>
                  <video autoPlay loop muted playsInline>
                    <source src={project.demoVideo} type="video/mp4" />
                  </video>
                </div>
                <div className={styles.projectInfo}>
                  <p className={styles.description}>{project.description}</p>
                  <div className={styles.skillTags}>
                    {project.skills.map((skill, index) => (
                      <span key={index} className={styles.tag}>{skill}</span>
                    ))}
                  </div>
                  <div className={styles.projectMeta}>
                    <span className={styles.category}>{project.category}</span>
                    <span className={styles.status}>{project.status}</span>
                  </div>
                  <button 
                    className={styles.contactButton}
                    onClick={() => handleContactClick(project)}
                  >
                    Contact Us
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.submissionSection}>
        <div className={styles.submissionContent}>
          <h2>Submit Your Problem Statement</h2>
          <p>Have a challenging problem that needs an innovative solution? Share it with our community of innovators and problem solvers.</p>
          
          <form ref={form} onSubmit={sendEmail} className={styles.submissionForm}>
            <div className={styles.formGroup}>
              <input 
                type="text" 
                name="user_name"
                placeholder="Your Name"
                required 
              />
            </div>
            <div className={styles.formGroup}>
              <input 
                type="email" 
                name="user_email"
                placeholder="Your Email"
                required 
              />
            </div>
            <div className={styles.formGroup}>
              <input 
                type="text" 
                name="problem_title"
                placeholder="Problem Title"
                required 
              />
            </div>
            <div className={styles.formGroup}>
              <textarea 
                name="problem_description"
                placeholder="Describe your problem statement in detail..."
                rows="4"
                required 
              ></textarea>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <select name="project_type" required>
                  <option value="">Project Type</option>
                  <option value="hackathon">Hackathon Project</option>
                  <option value="freelance">Freelance Project</option>
                  <option value="collaboration">Collaboration</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <select name="budget_range" required>
                  <option value="">Budget Range</option>
                  <option value="under_1000">Under $1,000</option>
                  <option value="1000_5000">$1,000 - $5,000</option>
                  <option value="5000_10000">$5,000 - $10,000</option>
                  <option value="above_10000">Above $10,000</option>
                  <option value="negotiable">Negotiable</option>
                </select>
              </div>
            </div>
            <div className={styles.formGroup}>
              <select name="category" required>
                <option value="">Select Category</option>
                <option value="healthcare">Healthcare</option>
                <option value="education">Education</option>
                <option value="sustainability">Sustainability</option>
                <option value="fintech">FinTech</option>
                <option value="other">Other</option>
              </select>
            </div>
            <button type="submit" className={styles.submitButton}>
              {submitStatus === 'sending' ? 'Sending...' : 'Submit Problem Statement'}
            </button>
            {submitStatus === 'success' && (
              <div className={styles.successMessage}>
                Your problem statement has been submitted successfully!
              </div>
            )}
            {submitStatus === 'error' && (
              <div className={styles.errorMessage}>
                There was an error submitting your form. Please try again.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Project Modal */}
      {showModal && selectedProject && (
        <div className={styles.modal} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={() => setShowModal(false)}>×</button>
            
            <div className={styles.modalHeader}>
              <h2>{selectedProject.title}</h2>
              <p className={styles.modalTagline}>{selectedProject.tagline}</p>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.projectDetails}>
                <h3>About the Project</h3>
                <p>{selectedProject.description}</p>
                
                <div className={styles.modalSkills}>
                  <h4>Technologies Used</h4>
                  <div className={styles.skillTags}>
                    {selectedProject.skills.map((skill, index) => (
                      <span key={index} className={styles.tag}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.teamSection}>
                <h3>Innovation Team</h3>
                <div className={styles.teamInfo}>
                  <img 
                    src={selectedProject.teamImage} 
                    alt="Innovation Team" 
                    className={styles.teamImage}
                  />
                  <div className={styles.teamDetails}>
                    <p className={styles.teamDescription}>
                      Our talented team of innovators brings diverse expertise in {selectedProject.skills.join(', ')}. 
                      With a shared passion for {selectedProject.category}, they're dedicated to pushing boundaries 
                      and creating impactful solutions.
                    </p>
                    <div className={styles.teamMembers}>
                      {selectedProject.innovators.map((member, index) => (
                        <span key={index} className={styles.memberName}>{member.name}</span>
                      ))}
                    </div>
                    <div className={styles.contactInfo}>
                      <p>Interested in collaboration?</p>
                      <a href="mailto:contact@42abudhabi.ae" className={styles.emailLink}>
                        contact@42abudhabi.ae
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InnovationHub; 