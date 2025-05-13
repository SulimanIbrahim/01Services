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

// Admin components
import AdminLayout from './components/Admin/AdminLayout';
import AdminAuth from './components/Admin/Auth/AdminAuth';
import Dashboard from './components/Admin/Dashboard/Dashboard';
import VisitorAccounts from './components/Admin/AccountManagement/VisitorAccounts';
import CandidateOverview from './components/Admin/CandidateOverview/CandidateOverview';
import HRInsights from './components/Admin/HRInsights/HRInsights';
import WorkshopsManagement from './components/Admin/WorkshopsManagement/WorkshopsManagement';
import ProjectsManagement from './components/Admin/ProjectsManagement/ProjectsManagement';

// Student Portal components
import StudentPortalLayout from './components/StudentPortal/Layout/StudentPortalLayout';
import ProfileForm from './components/StudentPortal/ProfileForm/ProfileForm';
import StudentWorkshops from './components/StudentPortal/Workshops/Workshops';

// Base protected route that checks if user is authenticated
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

// Protected route for regular users only (not students)
const RegularUserRoute = ({ children }) => {
  const { isAuthenticated, loading, isStudent } = useAuth();
  
  // Show a loading indicator while checking authentication status
  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }
  
  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  // Redirect students to their portal
  if (isStudent) {
    return <Navigate to="/student/profile" replace />;
  }
  
  return children;
};

// Protected route for students only
const StudentRoute = ({ children }) => {
  const { isAuthenticated, loading, isStudent } = useAuth();
  
  // Show a loading indicator while checking authentication status
  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }
  
  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  // Redirect non-students to main portal
  if (!isStudent) {
    return <Navigate to="/candidates" replace />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Admin routes without the main Navbar */}
          <Route path="/admin-login" element={
            <div className={styles.app}>
              <main className={styles.mainContent}>
                <AdminAuth />
              </main>
            </div>
          } />
          
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/visitor-accounts" element={
            <ProtectedRoute>
              <AdminLayout>
                <VisitorAccounts />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/candidate-overview" element={
            <ProtectedRoute>
              <AdminLayout>
                <CandidateOverview />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/hr-insights" element={
            <ProtectedRoute>
              <AdminLayout>
                <HRInsights />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/workshops" element={
            <ProtectedRoute>
              <AdminLayout>
                <WorkshopsManagement />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/projects" element={
            <ProtectedRoute>
              <AdminLayout>
                <ProjectsManagement />
              </AdminLayout>
            </ProtectedRoute>
          } />
          
          {/* Student Portal routes - only accessible to students */}
          <Route path="/student/profile" element={
            <StudentRoute>
              <StudentPortalLayout>
                <ProfileForm />
              </StudentPortalLayout>
            </StudentRoute>
          } />
          
          <Route path="/student/workshops" element={
            <StudentRoute>
              <StudentPortalLayout>
                <StudentWorkshops />
              </StudentPortalLayout>
            </StudentRoute>
          } />
          
          {/* Regular routes with Navbar */}
          <Route path="/*" element={
            <div className={styles.app}>
              <Navbar />
              <main className={styles.mainContent}>
                <Routes>
              <Route path="/" element={<Auth />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/candidates" element={
                <RegularUserRoute>
                  <SearchBar />
                </RegularUserRoute>
              } />
              <Route path="/candidates/search" element={
                <RegularUserRoute>
                  <SearchResults />
                </RegularUserRoute>
              } />
              <Route path="/workshops" element={
                <RegularUserRoute>
                  <Workshops />
                </RegularUserRoute>
              } />
              <Route path="/workshop-registration" element={
                <RegularUserRoute>
                  <Registration />
                </RegularUserRoute>
              } />
              <Route path="/innovation-hub" element={
                <RegularUserRoute>
                  <InnovationHub />
                </RegularUserRoute>
              } />
              <Route path="/about" element={<About />} />
                  <Route path="/" element={<Auth />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/candidates" element={
                    <RegularUserRoute>
                      <SearchBar />
                    </RegularUserRoute>
                  } />
                  <Route path="/candidates/search" element={
                    <RegularUserRoute>
                      <SearchResults />
                    </RegularUserRoute>
                  } />
                  <Route path="/workshops" element={
                    <RegularUserRoute>
                      <Workshops />
                    </RegularUserRoute>
                  } />
                  <Route path="/workshop-registration" element={
                    <RegularUserRoute>
                      <Registration />
                    </RegularUserRoute>
                  } />
                  <Route path="/innovation-hub" element={
                    <RegularUserRoute>
                      <InnovationHub />
                    </RegularUserRoute>
                  } />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
            </div>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;