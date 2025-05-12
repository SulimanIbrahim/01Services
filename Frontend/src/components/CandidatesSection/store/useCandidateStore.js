import { create } from 'zustand';
import { getAuthToken } from '../../../utils/auth';

// Backend API base URL
const API_BASE_URL = 'https://localhost';

// Track ongoing requests to prevent duplicates
let ongoingRequests = {};

const useCandidateStore = create((set, get) => ({
  // State
  candidates: [],
  filteredCandidates: [],
  searchQuery: '',
  isLoading: false,
  error: null,

  // Actions
  fetchCandidates: async (specialization = null) => {
    // Create a request key based on the parameters
    const requestKey = `fetch_${specialization || 'all'}`;
    
    // If this exact request is already in progress, don't start a new one
    if (ongoingRequests[requestKey]) {
      console.log('Skipping duplicate fetchCandidates call:', requestKey);
      return;
    }
    
    // Mark this request as in progress
    ongoingRequests[requestKey] = true;
    
    try {
      set({ isLoading: true, error: null });
      
      // Get auth token from cookie
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }
      
      // Use the /api/mongo/get_candidate endpoint
      const response = await fetch(`${API_BASE_URL}/api/mongo/get_candidate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token,
          ...(specialization ? { specialization } : {})
        }),
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to fetch candidates');
      }

      const data = await response.json();
      console.log(data);

      if (data.status === 'ok') {
        set({ 
          candidates: data.data, 
          filteredCandidates: data.data,
          isLoading: false 
        });
      } else {

        // console.log(data.status);
        throw new Error(data.message || 'Failed to fetch candidates');
      }
    } catch (error) {
      console.error('Error fetching candidates:', error.message);
      set({ 
        error: error.message, 
        isLoading: false 
      });
    } finally {
      // Clear the ongoing request flag when done
      delete ongoingRequests[requestKey];
    }
  },

  searchCandidates: async (query) => {
    // Create a request key based on the parameters
    const requestKey = `search_${query || 'all'}`;
    
    // If this exact request is already in progress, don't start a new one
    if (ongoingRequests[requestKey]) {
      console.log('Skipping duplicate searchCandidates call:', requestKey);
      return;
    }
    
    // Mark this request as in progress
    ongoingRequests[requestKey] = true;
    
    try {
      set({ isLoading: true, error: null, searchQuery: query });
      
      if (query === 'all' || !query) {
        // If query is 'all' or empty, fetch all candidates
        await get().fetchCandidates();
        delete ongoingRequests[requestKey]; // Clear flag early
        return;
      }

      // Get auth token from cookie
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }
      
      // Use the /api/search_candidate endpoint
      const response = await fetch(`${API_BASE_URL}/api/search_candidate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          token,
          query 
        }),
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to search candidates');
      }

      const data = await response.json();

      
      if (data.status === 'ok') {
        set({ 
          filteredCandidates: data.data,
          isLoading: false 
        });
      } else {
        throw new Error(data.message || 'Failed to search candidates');
      }
    } catch (error) {
      console.error('Error searching candidates:', error);
      set({ 
        error: error.message, 
        isLoading: false 
      });
    } finally {
      // Clear the ongoing request flag when done
      delete ongoingRequests[requestKey];
    }
  },

  createCandidate: async (candidateData) => {
    try {
      set({ isLoading: true, error: null });
      
      // Get auth token from cookie
      const token = getAuthToken();
      
      if (!token) {
        throw new Error('Authentication required. Please log in.');
      }
      
      // Use the /api/create_candidate endpoint
      const response = await fetch(`${API_BASE_URL}/api/create_candidate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          token,
          candidate: candidateData 
        }),
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to create candidate');
      }

      const data = await response.json();
      
      if (data.status === 'ok') {
        // Refresh candidate list after creating a new one
        await get().fetchCandidates();
        return data.data;
      } else {
        throw new Error(data.message || 'Failed to create candidate');
      }
    } catch (error) {
      console.error('Error creating candidate:', error);
      set({ 
        error: error.message, 
        isLoading: false 
      });
      throw error;
    }
  }
}));

export default useCandidateStore;  