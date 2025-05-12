import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Auth from './components/Auth/Auth';
import SearchBar from './components/CandidatesSection/SearchBar/SearchBar';
import SearchResults from './components/CandidatesSection/SearchResults/SearchResults';
import Workshops from './components/WorkshopsSection/Workshops';
import Registration from './components/WorkshopsSection/Registration/Registration';
import InnovationHub from './components/InnovationHub/InnovationHub';
import About from './pages/About';
import Contact from './pages/Contact';
import styles from './App.module.css';

function App() {
  return (
    <Router>
      <div className={styles.app}>
        <Navbar />
        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<Auth />} />
            <Route path="/Auth" element={<Auth />} />
            <Route path="/candidates" element={<SearchBar />} />
            <Route path="/candidates/search" element={<SearchResults />} />
            <Route path="/workshops" element={<Workshops />} />
            <Route path="/workshop-registration" element={<Registration />} />
            <Route path="/innovation-hub" element={<InnovationHub />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* Add other routes */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;