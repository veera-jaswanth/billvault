import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Auto-attach deviceId to all requests
api.interceptors.request.use((config) => {
  const deviceId = localStorage.getItem('billvault_device_id');
  if (deviceId && config.method !== 'get') {
    config.data = { ...config.data, deviceId };
  }
  return config;
});

export default api;