// src/routes/StaffRoutes.jsx - FIXED VERSION
import { Routes, Route, Navigate } from 'react-router-dom';
import StaffLayout from '../staff/layout/StaffLayout';
import StaffLogin from '../staff/pages/StaffLogin';
import StaffDashboard from '../staff/pages/StaffDashboard';
import StaffAppointments from '../staff/pages/StaffAppointments';
import StaffCalendar from '../staff/pages/StaffCalendar';
import StaffPatients from '../staff/pages/StaffPatients';
import StaffProfile from '../staff/pages/StaffProfile';
import AppointmentDetail from '../staff/pages/AppointmentDetail';

// ✅ Simple check: If user has role 'staff' in localStorage
const isStaffAuthenticated = () => {
  try {
    const userData = localStorage.getItem('userData');
    if (!userData) return false;
    
    const user = JSON.parse(userData);
    return user && user.role === 'staff'; // ✅ MUST check role === 'staff'
  } catch (error) {
    return false;
  }
};

const StaffRoutes = () => {
  return (
    <Routes>
      {/* Public route - staff login */}
      <Route path="/login" element={<StaffLogin />} />
      
      {/* Protected routes - require staff authentication */}
      <Route 
        path="/" 
        element={
          isStaffAuthenticated() ? 
            <StaffLayout /> : 
            <Navigate to="/staff/login" replace />
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="appointments" element={<StaffAppointments />} />
        <Route path="appointments/:id" element={<AppointmentDetail />} />
        <Route path="calendar" element={<StaffCalendar />} />
        <Route path="patients" element={<StaffPatients />} />
        <Route path="profile" element={<StaffProfile />} />
      </Route>
      
      {/* Catch all - redirect to login */}
      <Route path="*" element={<Navigate to="/staff/login" replace />} />
    </Routes>
  );
};

export default StaffRoutes;