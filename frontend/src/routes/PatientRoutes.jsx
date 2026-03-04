import { Routes, Route, Navigate } from 'react-router-dom'
import PatientLayout from '../patient/layout/PatientLayout'
import MyAppointments from '../patient/pages/MyAppointments'
import MyProfile from '../patient/pages/MyProfile'
import AppointmentDetails from '../patient/pages/AppointmentDetails'
import RescheduleAppointment from '../patient/pages/RescheduleAppointment'
import CancelAppointment from '../patient/pages/CancelAppointment' // Add this

const PatientRoutes = () => (
  <PatientLayout>
    <Routes>
      <Route path="/" element={<Navigate to="/patient/appointments" replace />} />
      <Route path="/appointments" element={<MyAppointments />} />
      <Route path="/profile" element={<MyProfile />} />
      <Route path="/appointments/:appointmentId" element={<AppointmentDetails />} />
      <Route path="/appointments/:appointmentId/reschedule" element={<RescheduleAppointment />} />
      <Route path="/appointments/:appointmentId/cancel" element={<CancelAppointment />} /> {/* Add this */}
      <Route path="*" element={<Navigate to="/patient/appointments" replace />} />
    </Routes>
  </PatientLayout>
)

export default PatientRoutes