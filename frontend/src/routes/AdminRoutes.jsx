// src/routes/AdminRoutes.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../admin/layout/AdminLayout';
import AdminDashboard from '../admin/pages/AdminDashboard';
import StaffManagement from '../admin/pages/StaffManagement';
import StaffForm from '../admin/pages/StaffForm';
import ServicesManagement from '../admin/pages/ServicesManagement';
import ServiceForm from '../admin/pages/ServiceForm';
import CalendarIntegration from '../admin/pages/CalendarIntegration';
import NotificationSettings from '../admin/pages/NotificationSettings';
import AuditLogs from '../admin/pages/AuditLogs';

const isAdminAuthenticated = () => {
  try {
    const userData = localStorage.getItem('userData');
    if (!userData) return false;
    
    const user = JSON.parse(userData);
    return user && user.role === 'admin';
  } catch (error) {
    return false;
  }
};

const AdminRoutes = () => {
  return (
    <Routes>
      <Route 
        path="/" 
        element={
          isAdminAuthenticated() ? 
            <AdminLayout /> : 
            <Navigate to="/staff/login" replace />
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        
        {/* Staff Management */}
        <Route path="staff" element={<StaffManagement />} />
        <Route path="staff/new" element={<StaffForm />} />
        <Route path="staff/:id" element={<StaffForm />} />
        <Route path="staff/:id/edit" element={<StaffForm />} />
        
        {/* Services Management */}
        <Route path="services" element={<ServicesManagement />} />
        <Route path="services/new" element={<ServiceForm />} />
        <Route path="services/:id" element={<ServiceForm />} />
        <Route path="services/:id/edit" element={<ServiceForm />} />
        
        {/* Integrations */}
        <Route path="integrations/calendar" element={<CalendarIntegration />} />
        
        {/* Settings */}
        <Route path="settings/notifications" element={<NotificationSettings />} />
        
        {/* Audit Logs */}
        <Route path="audit-logs" element={<AuditLogs />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;