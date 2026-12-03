import axios from 'axios';

// client/src/api.js (or wherever you use axios/fetch)
const API = import.meta.env.VITE_API_URL;
// example: axios.get(`${API}/api/transactions`)

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pft_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errMsg = (err) => err?.response?.data?.message || err?.message || 'Something went wrong';

export default api;
