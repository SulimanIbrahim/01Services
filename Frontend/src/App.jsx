import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Auth from './components/Auth/Auth';
import { AuthProvider, useAuth } from './components/Auth/AuthContext';
import SearchBar from './components/CandidatesSection/SearchBar/SearchBar';
import SearchResults from './components/CandidatesSection/SearchResults/SearchResults';
import Workshops from './components/WorkshopsSection/Workshops';
import Registration from './components/WorkshopsSection/Registration/Registration';
import InnovationHub from './components/InnovationHub/InnovationHub';
import About from './pages/About';
import Contact from './pages/Contact';
import styles from './App.module.css';

// Protected route component that redirects to login if not authenticated
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  // Show a loading indicator while checking authentication status
  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }
  
  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className={styles.app}>
          <Navbar />
          <main className={styles.mainContent}>
            <Routes>
              <Route path="/" element={<Auth />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/candidates" element={
                <ProtectedRoute>
                  <SearchBar />
                </ProtectedRoute>
              } />
              <Route path="/candidates/search" element={
                <ProtectedRoute>
                  <SearchResults />
                </ProtectedRoute>
              } />
              <Route path="/workshops" element={
                <ProtectedRoute>
                  <Workshops />
                </ProtectedRoute>
              } />
              <Route path="/workshop-registration" element={
                <ProtectedRoute>
                  <Registration />
                </ProtectedRoute>
              } />
              <Route path="/innovation-hub" element={
                <ProtectedRoute>
                  <InnovationHub />
                </ProtectedRoute>
              } />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* Add other routes */}
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;