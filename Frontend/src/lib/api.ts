import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token to headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API endpoints
export const authAPI = {
  // Login user
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/api/auth/login/', credentials);
    return response.data;
  },

  // Register user
  register: async (userData: {
    full_name: string;
    email: string;
    password: string;
    confirm_password: string;
    user_type: 'Job Seeker' | 'Employer' | 'Both';
    // Job Seeker specific fields
    job_title?: string;
    experience_level?: string;
    location?: string;
    salary_range?: string;
    // Employer specific fields
    company_name?: string;
    position?: string;
    company_size?: string;
    industry?: string;
  }) => {
    const response = await api.post('/api/auth/register/', userData);
    return response.data;
  },

  // Logout user
  logout: async () => {
    const response = await api.post('/api/auth/logout/');
    return response.data;
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/api/auth/profile/');
    return response.data;
  },

  // Google OAuth
  googleAuth: async (token: string) => {
    const response = await api.post('/auth/google/', { token });
    return response.data;
  },
};

export default api; 