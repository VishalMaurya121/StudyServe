// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// API Endpoints
export const API_ENDPOINTS = {
  // Courses
  COURSES: '/courses',
  COURSE_BY_ID: (id) => `/courses/${id}`,
  COURSE_BY_CATEGORY: (category) => `/courses/category/${category}`,
  SEARCH_COURSES: '/courses/search',

  // Users
  USERS: '/users',
  USER_BY_ID: (id) => `/users/${id}`,
  ENROLL_COURSE: '/users/enroll',

  // Tests
  TESTS: '/tests',
  TEST_BY_ID: (id) => `/tests/${id}`,
  TESTS_BY_COURSE: (courseId) => `/tests/course/${courseId}`,
  SUBMIT_TEST: '/tests/submit',
  USER_SUBMISSIONS: (userId) => `/submissions/${userId}`
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  NOT_FOUND: 'Resource not found.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You don\'t have permission to access this resource.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  ENROLLMENT_SUCCESS: 'Successfully enrolled in course!',
  SUBMISSION_SUCCESS: 'Test submitted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!'
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  DEFAULT_PAGE: 1
};

// Cache Time (in minutes)
export const CACHE_TIME = {
  COURSES: 30,
  USERS: 15,
  TESTS: 30
};
