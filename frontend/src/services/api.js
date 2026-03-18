import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('ep_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ep_token');
      localStorage.removeItem('ep_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const loginUser = (data) => API.post('/auth/login', data);
export const registerStudent = (data) => API.post('/auth/register/student', data);
export const getMe = () => API.get('/auth/me');

// Students
export const getStudents = (params) => API.get('/students', { params });
export const getStudent = (id) => API.get(`/students/${id}`);
export const getStudentDashboard = (id) => API.get(`/students/${id}/dashboard`);
export const updateStudent = (id, data) => API.put(`/students/${id}`, data);
export const getWeakStudents = () => API.get('/students/analytics/weak');

// Leads
export const createLead = (data) => API.post('/leads', data);
export const getLeads = (params) => API.get('/leads', { params });
export const updateLead = (id, data) => API.put(`/leads/${id}`, data);
export const addLeadNote = (id, data) => API.post(`/leads/${id}/notes`, data);
export const convertLead = (id, data) => API.post(`/leads/${id}/convert`, data);
export const getLeadFunnel = () => API.get('/leads/analytics/funnel');

// Courses & Batches
export const getCourses = () => API.get('/courses');
export const createCourse = (data) => API.post('/courses', data);
export const getBatches = () => API.get('/batches');
export const createBatch = (data) => API.post('/batches', data);

// Tests
export const getTests = (params) => API.get('/tests', { params });
export const createTest = (data) => API.post('/tests', data);
export const startTest = (id) => API.get(`/tests/${id}/start`);
export const submitTest = (id, data) => API.post(`/tests/${id}/submit`, data);
export const getStudentResults = (studentId) => API.get(`/tests/results/${studentId}`);
export const getLeaderboard = (batchId) => API.get(`/results/leaderboard/${batchId}`);

// Attendance
export const markAttendance = (data) => API.post('/attendance', data);
export const getBatchAttendance = (batchId, params) => API.get(`/attendance/batch/${batchId}`, { params });
export const getStudentAttendance = (studentId) => API.get(`/attendance/student/${studentId}`);

// Teachers
export const getTeachers = () => API.get('/teachers');

// Dashboard
export const getAdminDashboard = () => API.get('/dashboard/admin');

// Referrals
export const getReferrals = (studentId) => API.get(`/referrals/${studentId}`);
export const validateReferral = (code) => API.post('/referrals/validate', { code });

// Counseling
export const bookCounseling = (data) => API.post('/counseling', data);
export const getCounselingSessions = (params) => API.get('/counseling', { params });
export const updateCounseling = (id, data) => API.put(`/counseling/${id}`, data);

// Parents
export const getChildData = (studentId) => API.get(`/parents/child/${studentId}`);

// WhatsApp
export const sendWhatsApp = (data) => API.post('/whatsapp/send', data);

export default API;
