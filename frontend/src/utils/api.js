import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const subscribeToTrial = async (payload) => api.post('/billing/subscribe', payload);
export const login = async (payload) => api.post('/auth/login', payload);
export const register = async (payload) => api.post('/auth/register', payload);

export default api;
