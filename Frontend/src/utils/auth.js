/**
 * Authentication utility functions for managing tokens and auth state
 */

// Set authentication token in cookie
export const setAuthToken = (token) => {
  // Set cookie with 24-hour expiration, secure, and samesite attributes
  document.cookie = `token=${token}; path=/; max-age=86400; secure; samesite=strict`;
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

// Remove authentication token from cookie
export const removeAuthToken = () => {
  // Setting expiration in the past effectively removes the cookie
  document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; secure; samesite=strict';
};

// Check if user is logged in by verifying token with the API
export const isLoggedIn = async () => {
  const token = getAuthToken();
  
  if (!token) {
    return false;
  }
  
  // Special handling for student tokens (for demo purposes)
  // In a real application, all tokens would be validated with the server
  if (token.startsWith('student_')) {
    console.log('Student token detected, bypassing server validation');
    return true;
  }
  
  try {
    const response = await fetch('https://localhost/api/is_logged_in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
      credentials: 'include'
    });
    
    const data = await response.json();
    return data.status === "ok" && data.data.is_logged_in === true;
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
};

// Logout user by revoking token
export const logout = async () => {
  const token = getAuthToken();
  
  if (!token) {
    return true; // Already logged out
  }
  
  try {
    const response = await fetch('https://localhost/api/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
      credentials: 'include'
    });
    
    const data = await response.json();
    if (data.status === "ok") {
      removeAuthToken();
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error logging out:', error);
    return false;
  }
};
