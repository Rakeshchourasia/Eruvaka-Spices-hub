import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add the auth token header to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if error is due to an invalid token (401 Unauthorized)
    if (error.response && error.response.status === 401) {
      // Clear token and redirect to login if necessary
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // For a hard redirect: window.location.href = '/login'; 
    }
    return Promise.reject(error);
  }
);

export default api;