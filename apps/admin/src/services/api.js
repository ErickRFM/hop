import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hh_access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem('hh_refresh_token');
      if (refreshToken) {
        const { data } = await axios.post(`${api.defaults.baseURL}/auth/refresh`, { refreshToken });
        localStorage.setItem('hh_access_token', data.tokens.accessToken);
        localStorage.setItem('hh_refresh_token', data.tokens.refreshToken);
        original.headers.Authorization = `Bearer ${data.tokens.accessToken}`;
        return api(original);
      }
    }
    return Promise.reject(error);
  }
);
