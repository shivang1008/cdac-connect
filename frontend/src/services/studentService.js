import api from './api';

export const studentService = {
  getProfile: async () => {
    const response = await api.get('/student/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/student/profile', profileData);
    return response.data;
  },

  getAttendance: async () => {
    const response = await api.get('/student/attendance');
    return response.data;
  },

  getMarks: async () => {
    const response = await api.get('/student/marks');
    return response.data;
  },

  getCourses: async () => {
    const response = await api.get('/student/courses');
    return response.data;
  },

  getTimetable: async () => {
    const response = await api.get('/student/timetable');
    return response.data;
  },

  getFeeDetails: async () => {
    const response = await api.get('/student/fee-details');
    return response.data;
  },

  getAnnouncements: async () => {
    const response = await api.get('/student/announcements');
    return response.data;
  },

  getDashboard: async () => {
    const response = await api.get('/student/dashboard');
    return response.data;
  },
};