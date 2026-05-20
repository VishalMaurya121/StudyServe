import axios from 'axios';
import { API_BASE_URL } from './constants.js';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Course API functions
export const courseAPI = {
  getAll: () => api.get('/courses'),
  getById: (id) => api.get(`/courses/${id}`),
  create: (courseData) => api.post('/courses', courseData),
  update: (id, courseData) => api.put(`/courses/${id}`, courseData),
  delete: (id) => api.delete(`/courses/${id}`),
};

// Video API functions
export const videoAPI = {
  getByCourse: (courseId) => api.get(`/videos/course/${courseId}`),
  create: (videoData) => api.post('/videos', videoData),
  update: (id, videoData) => api.put(`/videos/${id}`, videoData),
  delete: (id) => api.delete(`/videos/${id}`),
};

// User API functions
export const userAPI = {
  login: (credentials) => api.post('/users/login', credentials),
  register: (userData) => api.post('/users/register', userData),
  getProfile: () => api.get('/users/profile'),
  enrollCourse: (courseId) => api.post('/users/enroll', { courseId }),
};

// Contact API functions
export const contactAPI = {
  sendMessage: (messageData) => api.post('/contact', messageData),
};

export default api;
