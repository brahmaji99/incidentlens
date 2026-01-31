import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// Centralized API client (ready to connect backend when available)
export const api = axios.create({ baseURL });

// Useful: interceptors to handle errors or auth later
api.interceptors.response.use(
  (r) => r,
  (error) => {
    // You can add centralized error logging/toast here
    return Promise.reject(error);
  }
);