// src/services/staff.service.js - COMPLETE WITH ALL EXPORTS
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with auth header
const staffApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to add token
staffApi.interceptors.request.use(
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

// ================ STAFF AUTH ================
export const staffLogin = (credentials) => {
  return staffApi.post('/staff/login', credentials);
};

export const staffLogout = () => {
  return staffApi.post('/staff/logout');
};

export const getStaffProfile = () => {
  return staffApi.get('/staff/profile');
};

// ✅ FIX: Add this export
export const updateStaffProfile = (profileData) => {
  return staffApi.put('/staff/profile', profileData);
};

// ================ APPOINTMENTS ================
export const getStaffAppointments = (params = {}) => {
  return staffApi.get('/staff/appointments', { params });
};

export const getAppointmentById = (id) => {
  return staffApi.get(`/staff/appointments/${id}`);
};

export const updateAppointmentStatus = (id, status) => {
  return staffApi.put(`/staff/appointments/${id}/status`, { status });
};

export const addAppointmentNote = (id, note) => {
  return staffApi.post(`/staff/appointments/${id}/notes`, { note });
};

export const rescheduleAppointment = (id, newDateTime) => {
  return staffApi.put(`/staff/appointments/${id}/reschedule`, newDateTime);
};

export const createAppointment = (appointmentData) => {
  return staffApi.post('/staff/appointments', appointmentData);
};

// ================ PATIENTS ================
export const getPatients = (params = {}) => {
  return staffApi.get('/staff/patients', { params });
};

export const getPatientById = (id) => {
  return staffApi.get(`/staff/patients/${id}`);
};

export const createPatient = (patientData) => {
  return staffApi.post('/staff/patients', patientData);
};

export const updatePatient = (id, patientData) => {
  return staffApi.put(`/staff/patients/${id}`, patientData);
};

export const searchPatients = (query) => {
  return staffApi.get('/staff/patients/search', { params: { q: query } });
};

// ================ SERVICES ================
export const getServices = () => {
  return staffApi.get('/services');
};

export const getServiceById = (id) => {
  return staffApi.get(`/services/${id}`);
};

// ================ STAFF SCHEDULE ================
export const getStaffSchedule = (params = {}) => {
  return staffApi.get('/staff/schedule', { params });
};

export const updateStaffSchedule = (scheduleData) => {
  return staffApi.put('/staff/schedule', scheduleData);
};

// ================ DASHBOARD STATS ================
export const getDashboardStats = () => {
  return staffApi.get('/staff/dashboard/stats');
};

export default staffApi;