import React, { useState } from 'react';
import styles from './Workshops.module.css';
import Modal from './Modal';
import { FaGraduationCap, FaUsers, FaClock } from 'react-icons/fa';
import backgroundVideo from '../../assets/workshop.mp4';

const workshops = [
  {
    id: 1,
    title: "Generative AI & Prompt Engineering Bootcamp",
    shortDescription: "Master AI fundamentals and prompt engineering techniques",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    fullDetails: {
      programName: "Generative AI & Prompt Engineering Bootcamp",
      learningOutcomes: [
        "Understand the basic principles of AI, Generative AI and Prompt Engineering",
        "Explore real-world applications of AI and Prompt Engineering",
        "Develop curiosity and creativity in using AI and Prompt Engineering"
      ],
      learningStyle: "Hands-On Learning Approach",
      learnByDoing: "Students will master AI fundamentals, generative AI, and prompt engineering. They will create their own prompts and design unique approaches.",
      sessions: [
        {
          title: "Session 1: Introduction to Generative AI (90 minutes)",
          topics: [
            "Introduction to Generative AI: What is it and why it important?",
            "Basics of Prompt Engineering: Understanding how prompts work",
            "Exploring simple Generative AI models and their applications"
          ]
        },
        {
          title: "Session 2: Tools and Applications (90 minutes)",
          topics: [
            "Introduction to user-friendly tools for Generative AI",
            "Image and text generation tools",
            "Speech to Text conversion tools",
            "Hands-on activities and guided exercises"
          ]
        },
        {
          title: "Session 3: Real-world Applications (90 minutes)",
          topics: [
            "Practical applications and resources",
            "Real-world applications in art, storytelling, and creative fields",
            "Exploring AI-driven creativity"
          ]
        }
      ],
      language: "Basic English",
      targetAudience: "High school students with an interest in technology and AI"
    }
  },
  {
    id: 2,
    title: "Innovate with AI Workshop",
    shortDescription: "Full-day comprehensive AI program covering machine learning to practical applications",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e",
    fullDetails: {
      programName: "Innovate with AI Workshop",
      learningOutcomes: [
        "Understand key AI concepts and technologies (machine learning, deep learning, computer vision, large language models)",
        "Identify and evaluate the applications of AI across various industries",
        "Train AI/artificial image classification model to identify UAE landmarks using machine learning tools",
        "Build a predictive model to estimate housing prices based on property features",
        "Apply prompt engineering techniques to generate high-quality and relevant AI responses",
        "Create visually appealing reports by leveraging prompt engineering with tools like Perplexity",
        "Design visually appealing report covers using generative AI tools like DALL-E",
        "Clean, analyze, and structure data effectively using AI tools integrated into Excel",
        "Create visually appealing and professional slide presentations efficiently using AI tools",
        "Understand key AI challenges, including data privacy, bias, hallucinations, and deep fakes"
      ],
      learningStyle: "Hands-On Learning Approach",
      learnByDoing: "Participants will build image classification and predictive models, design reports, and use AI in Excel for data processing, ensuring practical, real-world application of AI concepts.",
      programContents: [
        {
          title: "Introduction to AI",
          topics: [
            "Overview of AI: Definition, brief history, types, and key applications",
            "Key enablers of AI: Data, algorithms, and compute power",
            "How AI learns: The role of pattern recognition and prediction in AI systems"
          ]
        },
        {
          title: "Training AI Models",
          topics: [
            "Building an image classification model using Teachable Machine",
            "Creating a predictive model for housing prices"
          ]
        }
      ],
      language: "English",
      targetAudience: "Professionals and students interested in practical AI applications"
    }
  }
];

const Workshops = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  const handleCardClick = (workshop) => {
    setSelectedWorkshop(workshop);
  };

  const handleCloseModal = () => {
    setSelectedWorkshop(null);
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.heroSection}>
        <div className={styles.videoBackground}>
          <video autoPlay loop muted playsInline>
            <source src={backgroundVideo} type="video/mp4" />
          </video>
          <div className={styles.videoOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <h1>TRANSFORM YOUR SKILLS</h1>
          <p>Join our innovative workshops and stay ahead in the tech industry</p>
        </div>
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <FaGraduationCap className={styles.statIcon} />
            <div>
              <h3>500+</h3>
              <p>Graduates</p>
            </div>
          </div>
          <div className={styles.statItem}>
            <FaUsers className={styles.statIcon} />
            <div>
              <h3>50+</h3>
              <p>Expert Mentors</p>
            </div>
          </div>
          <div className={styles.statItem}>
            <FaClock className={styles.statIcon} />
            <div>
              <h3>1000+</h3>
              <p>Training Hours</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2>Available Workshops</h2>
          <p>Choose from our carefully curated selection of tech workshops</p>
        </div>

        <div className={styles.cardsGrid}>
          {workshops.map((workshop) => (
            <div
              key={workshop.id}
              className={styles.card}
              onClick={() => handleCardClick(workshop)}
            >
              <div className={styles.cardImage}>
                <img src={workshop.image} alt={workshop.title} />
                <div className={styles.cardOverlay}>
                  <span>Learn More</span>
                </div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.cardBadge}>Featured</div>
                <h2>{workshop.title}</h2>
                <p>{workshop.shortDescription}</p>
                <div className={styles.cardFooter}>
                  <span>Duration: 4.5 hours</span>
                  <span>•</span>
                  <span>Live Sessions</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2>Can't find what you're looking for?</h2>
          <p>We're constantly adding new workshops. Drop us a line and we'll notify you of new additions.</p>
          <button className={styles.ctaButton}>Notify Me</button>
        </div>
      </div>

      {selectedWorkshop && (
        <Modal workshop={selectedWorkshop} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Workshops; 