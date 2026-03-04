// src/services/admin.service.js
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const adminApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token interceptor
adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ================ STAFF MANAGEMENT ================
export const getStaffList = (params = {}) => {
  return adminApi.get('/admin/staff', { params });
};

export const getStaffById = (id) => {
  return adminApi.get(`/admin/staff/${id}`);
};

export const createStaff = (staffData) => {
  return adminApi.post('/admin/staff', staffData);
};

export const updateStaff = (id, staffData) => {
  return adminApi.put(`/admin/staff/${id}`, staffData);
};

export const deleteStaff = (id) => {
  return adminApi.delete(`/admin/staff/${id}`);
};

export const updateStaffWorkingHours = (id, hours) => {
  return adminApi.put(`/admin/staff/${id}/working-hours`, hours);
};

// ================ SERVICES MANAGEMENT ================
export const getServicesList = (params = {}) => {
  return adminApi.get('/admin/services', { params });
};

export const getServiceById = (id) => {
  return adminApi.get(`/admin/services/${id}`);
};

export const createService = (serviceData) => {
  return adminApi.post('/admin/services', serviceData);
};

export const updateService = (id, serviceData) => {
  return adminApi.put(`/admin/services/${id}`, serviceData);
};

export const deleteService = (id) => {
  return adminApi.delete(`/admin/services/${id}`);
};

// ================ CALENDAR INTEGRATION ================
export const getGoogleAuthUrl = () => {
  return adminApi.get('/integrations/google/oauth-url');
};

export const connectGoogleCalendar = (code) => {
  return adminApi.post('/integrations/google/callback', { code });
};

export const disconnectGoogleCalendar = () => {
  return adminApi.post('/integrations/google/disconnect');
};

export const getIntegrationStatus = () => {
  return adminApi.get('/integrations/status');
};

// ================ NOTIFICATION SETTINGS ================
export const getNotificationSettings = () => {
  return adminApi.get('/settings/notifications');
};

export const updateNotificationSettings = (settings) => {
  return adminApi.post('/settings/notifications', settings);
};

export const testNotification = (type, recipient) => {
  return adminApi.post('/settings/notifications/test', { type, recipient });
};

// ================ AUDIT LOGS ================
export const getAuditLogs = (params = {}) => {
  return adminApi.get('/audit-logs', { params });
};

export const getAuditLogDetails = (id) => {
  return adminApi.get(`/audit-logs/${id}`);
};

// ================ DASHBOARD STATS ================
export const getAdminStats = () => {
  return adminApi.get('/admin/dashboard/stats');
};

export default adminApi;