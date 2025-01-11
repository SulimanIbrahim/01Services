import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import CandidatesSection from './components/CandidatesSection/CandidatesSection';
import WorkshopSection from './components/WorkshopSection/WorkshopSection';
import InnovationHub from './components/InnovationHub/InnovationHub';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/candidates" replace />} />
          <Route path="/candidates" element={<CandidatesSection />} />
          <Route path="/workshops" element={<WorkshopSection />} />
          <Route path="/innovation-hub" element={<InnovationHub />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;