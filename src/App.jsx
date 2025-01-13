import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import SearchBar from './components/CandidatesSection/SearchBar/SearchBar';
import SearchResults from './components/CandidatesSection/SearchResults/SearchResults';
import styles from './App.module.css';

function App() {
  return (
    <Router>
      <div className={styles.app}>
        <Navbar />
        <main className={styles.mainContent}>
          <Routes>
            <Route path="/" element={<SearchBar />} />
            <Route path="/candidates" element={<SearchBar />} />
            <Route path="/candidates/search" element={<SearchResults />} />
            {/* Add other routes */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;