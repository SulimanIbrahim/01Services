// Mock data for workshops and events
export const mockWorkshops = [
  {
    id: 1,
    title: "Introduction to Docker",
    description: "Learn the basics of containerization with Docker. This workshop covers Docker fundamentals, creating images, and managing containers.",
    date: "2025-06-01T14:00:00Z",
    location: "42 Campus - Room A102",
    instructor: "John Smith",
    maxParticipants: 25,
    duration: "3 hours",
    prerequisites: ["Basic command line knowledge"],
    level: "Beginner"
  },
  {
    id: 2,
    title: "Advanced React Patterns",
    description: "Dive deep into advanced React patterns including compound components, the render props pattern, and state management strategies.",
    date: "2025-06-10T15:30:00Z",
    location: "42 Campus - Room B205",
    instructor: "Sarah Johnson",
    maxParticipants: 20,
    duration: "4 hours",
    prerequisites: ["React basics", "JavaScript ES6"],
    level: "Advanced"
  },
  {
    id: 3,
    title: "Algorithms & Data Structures Workshop",
    description: "Prepare for technical interviews with this hands-on algorithms and data structures workshop focusing on common interview problems.",
    date: "2025-06-15T10:00:00Z",
    location: "42 Campus - Room C301",
    instructor: "Michael Chen",
    maxParticipants: 30,
    duration: "6 hours",
    prerequisites: ["Basic programming knowledge", "Problem-solving skills"],
    level: "Intermediate"
  },
  {
    id: 4,
    title: "Cybersecurity Fundamentals",
    description: "Explore the fundamentals of cybersecurity including threat modeling, common vulnerabilities, and basic security practices.",
    date: "2025-06-22T13:00:00Z",
    location: "42 Campus - Room A105",
    instructor: "Emma Williams",
    maxParticipants: 25,
    duration: "3 hours",
    prerequisites: ["Networking basics"],
    level: "Beginner"
  },
  {
    id: 5,
    title: "Machine Learning with Python",
    description: "Introduction to machine learning concepts and implementation using Python and popular libraries like scikit-learn and TensorFlow.",
    date: "2025-07-05T11:00:00Z",
    location: "42 Campus - Room D401",
    instructor: "David Lee",
    maxParticipants: 20,
    duration: "5 hours",
    prerequisites: ["Python basics", "Basic statistics knowledge"],
    level: "Intermediate"
  }
];

// Mock data for upcoming events
export const mockEvents = [
  {
    id: 101,
    title: "42 Network Career Fair",
    description: "Connect with top tech companies looking to hire 42 students. Bring your resume and prepare your elevator pitch!",
    date: "2025-06-20T09:00:00Z",
    location: "42 Campus - Main Hall",
    type: "Career Event"
  },
  {
    id: 102,
    title: "Open Source Contribution Day",
    description: "Learn how to contribute to open source projects with guidance from experienced contributors.",
    date: "2025-06-25T10:00:00Z",
    location: "42 Campus - Room B201",
    type: "Hackathon"
  },
  {
    id: 103,
    title: "Tech Talk: Future of AI",
    description: "Industry experts discuss the future of AI and its impact on software development and society.",
    date: "2025-07-10T18:00:00Z",
    location: "42 Campus - Auditorium",
    type: "Tech Talk"
  }
];

// Helper function to format date
export const formatDate = (dateString) => {
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return new Date(dateString).toLocaleDateString(undefined, options);
};
