import React, { createContext, useState, useContext, useEffect } from 'react';
import { getAuthToken, getUserType, isLoggedIn, logout } from '../../utils/auth';

// Create auth context
const AuthContext = createContext(null);

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check login status on mount
  useEffect(() => {
    const checkAuth = async () => {
      const loggedIn = await isLoggedIn();
      if (loggedIn) {
        const token = getAuthToken();
        const userType = getUserType();
        setUser({ token, userType });
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Handle logout
  const handleLogout = async () => {
    const success = await logout();
    if (success) {
      setUser(null);
      return true;
    }
    return false;
  };

  // Set user after login
  const handleLogin = (token, userType = 'regular') => {
    setUser({ token, userType });
  };

  // Auth context value
  const value = {
    user,
    isAuthenticated: !!user,
    userType: user ? user.userType : null,
    loading,
    login: handleLogin,
    logout: handleLogout,
    isStudent: user ? user.userType === 'student' : false,
    isRegularUser: user ? user.userType === 'regular' : false
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
