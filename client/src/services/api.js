import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Auth APIs
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getCurrentUser: () => API.get('/auth/current-user'),
};

// Question APIs
export const questionAPI = {
  getQuestions: (params) => API.get('/questions', { params }),
  getRandomQuestions: (params) => API.get('/questions/random', { params }),
  getQuestionById: (id) => API.get(`/questions/${id}`),
  getCategories: () => API.get('/questions/categories'),
  getCompanies: () => API.get('/questions/companies'),
};

// Result APIs
export const resultAPI = {
  submitInterview: (data) => API.post('/results/submit', data),
  getUserResults: (params) => API.get('/results/user-results', { params }),
  getResultById: (id) => API.get(`/results/${id}`),
  getLeaderboard: (params) => API.get('/results/leaderboard', { params }),
  getAnalytics: () => API.get('/results/analytics'),
};

// User APIs
export const userAPI = {
  getUserProfile: () => API.get('/users/profile'),
  getUserById: (id) => API.get(`/users/${id}`),
  updateUserProfile: (data) => API.put('/users/profile', data),
  changePassword: (data) => API.put('/users/change-password', data),
};

export default API;
