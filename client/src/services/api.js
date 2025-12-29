import axios from 'axios';
import { toast } from 'react-hot-toast';

// Create axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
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
    const { response } = error;
    
    // Handle token expiration
    if (response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      toast.error('Session expired. Please log in again.');
    }
    
    // Handle other errors
    if (response?.data?.message) {
      toast.error(response.data.message);
    } else if (error.message === 'Network Error') {
      toast.error('Network error. Please check your connection.');
    } else {
      toast.error('An error occurred. Please try again.');
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

// Courses API
export const coursesAPI = {
  getAllCourses: () => api.get('/courses'),
  getCourse: (id) => api.get(`/courses/${id}`),
  createCourse: (courseData) => api.post('/courses', courseData),
  updateCourse: (id, courseData) => api.patch(`/courses/${id}`, courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}`),
  getCourseStats: () => api.get('/courses/stats'),
};

// Innovation API
export const innovationAPI = {
  logInnovation: (data) => api.post('/innovation', data),
  getInnovations: () => api.get('/innovation'),
  updateInnovation: (id, data) => api.patch(`/innovation/${id}`, data),
  deleteInnovation: (id) => api.delete(`/innovation/${id}`),
};

// Credits API
export const creditsAPI = {
  getCredits: () => api.get('/credits'),
  getCreditHistory: () => api.get('/credits/history'),
  requestCreditTransfer: (data) => api.post('/credits/transfer', data),
};

// Progress API
export const progressAPI = {
  getProgress: () => api.get('/progress'),
  updateProgress: (data) => api.post('/progress', data),
  getCourseProgress: (courseId) => api.get(`/progress/course/${courseId}`),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (data) => api.patch('/users/me', data),
  changePassword: (data) => api.patch('/users/change-password', data),
};

export default api;
