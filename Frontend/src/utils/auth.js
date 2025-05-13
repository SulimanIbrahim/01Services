/**
 * Authentication utility functions for managing tokens and auth state
 */

// Set authentication token and user type in cookies
export const setAuthToken = (token, userType = 'regular') => {
  // Set token cookie with 24-hour expiration, secure, and samesite attributes
  document.cookie = `token=${token}; path=/; max-age=86400; secure; samesite=strict`;
  // Store user type separately
  document.cookie = `userType=${userType}; path=/; max-age=86400; secure; samesite=strict`;
};

// Get authentication token from cookie
export const getAuthToken = () => {
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'token') {
      return value;
    }
  }
  return null;
};

// Get user type from cookie
export const getUserType = () => {
  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'userType') {
      return value;
    }
  }
  return 'regular'; // Default to regular if not specified
};

// Remove authentication token and user type from cookies
export const removeAuthToken = () => {
  // Setting expiration in the past effectively removes the cookies
  document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; secure; samesite=strict';
  document.cookie = 'userType=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; secure; samesite=strict';
};

// Check if user is logged in by verifying token with the API
export const isLoggedIn = async () => {
  const token = getAuthToken();
  
  if (!token) {
    return false;
  }
  
  try {
    const response = await fetch('https://localhost/api/is_logged_in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
      credentials: 'include'
    });
    
    const data = await response.json();
    
    if (data.status === "ok" && data.data.is_logged_in === true) {
      // Update the user type cookie if it came back from the server
      if (data.data.user_type) {
        setAuthToken(token, data.data.user_type);
      }
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
};

// Logout user by revoking token
export const logout = async () => {
  const token = getAuthToken();
  const userType = getUserType();
  
  if (!token) {
    return true; // Already logged out
  }
  
  try {
    // For student users, use the student-specific logout endpoint
    const endpoint = userType === 'student' 
      ? 'https://localhost/api/student/logout' 
      : 'https://localhost/api/logout';
      
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
      credentials: 'include'
    });
    
    const data = await response.json();
    
    // Always remove local tokens even if server response indicates failure
    // This ensures user can log out even if server-side logout fails
    removeAuthToken();
    
    return true;
  } catch (error) {
    console.error('Error logging out:', error);
    // Even if there's an error, remove local tokens to ensure user is logged out client-side
    removeAuthToken();
    return true;
  }
};
