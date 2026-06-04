// src/config/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

// Function to get CSRF token from cookie
const getCsrfToken = () => {
  const cookies = document.cookie.split(';');
  for (let cookie of cookies) {
    const [name, value] = cookie.trim().split('=');
    if (name === 'XSRF-TOKEN') {
      return value;
    }
  }
  return null;
};

// Function to fetch CSRF token from server
const fetchCsrfToken = async () => {
  try {
    await api.get("/auth/csrf");
    return getCsrfToken();
  } catch (error) {
    console.error("Failed to fetch CSRF token:", error);
    return null;
  }
};

// Request interceptor to add CSRF token
api.interceptors.request.use(
  async (config) => {
    // Add CSRF token for POST, PUT, DELETE requests
    if (config.method === 'post' || config.method === 'put' || config.method === 'delete') {
      let token = getCsrfToken();
      if (!token) {
        token = await fetchCsrfToken();
      }
      if (token) {
        config.headers['X-XSRF-TOKEN'] = token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for 403 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 403 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Refresh CSRF token
      const newToken = await fetchCsrfToken();
      if (newToken) {
        originalRequest.headers['X-XSRF-TOKEN'] = newToken;
        return api(originalRequest);
      }
    }
    
    if (error.response?.status === 401) {
      window.location.href = "/login";
    }
    
    return Promise.reject(error);
  }
);

export default api;