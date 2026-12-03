import axios from 'axios';

const api = axios.create({
 baseURL: VITE_API_URL, // e.g. https://tamaro-backend.vercel.app/api
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pft_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errMsg = (err) => err?.response?.data?.message || err?.message || 'Something went wrong';

export default api;
