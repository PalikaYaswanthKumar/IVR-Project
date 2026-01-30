import { Routes, Route, Navigate } from 'react-router-dom'
import MyAppointments from '../patient/pages/MyAppointments'
import MyProfile from '../patient/pages/MyProfile'

const PatientRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/patient/appointments" replace />} />
    <Route path="/appointments" element={<MyAppointments />} />
    <Route path="/profile" element={<MyProfile />} />
    <Route path="*" element={<Navigate to="/patient/appointments" replace />} />
  </Routes>
)

export default PatientRoutes