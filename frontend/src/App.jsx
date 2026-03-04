import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'

import PublicRoutes from './routes/PublicRoutes'
import PatientRoutes from './routes/PatientRoutes'
import AuthRoutes from './routes/AuthRoutes'
import StaffRoutes from './routes/StaffRoutes'
import StaffLogin from './staff/pages/StaffLogin'
import AdminRoutes from './routes/AdminRoutes'  
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    <span className="ml-3">Loading...</span>
  </div>
)

function App() {
  const { userData, isLoading } = useContext(AppContext)

  if (isLoading) return <LoadingSpinner />

  return (
    <Router>
      <Routes>

        {/* 1️⃣ ROOT */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* 2️⃣ AUTH */}
        <Route path="/auth/*" element={<AuthRoutes />} />

        {/* 3️⃣ STAFF LOGIN (PUBLIC) */}
        <Route path="/staff/login" element={<StaffLogin />} />

        {/* 4️⃣ STAFF ROUTES (Let StaffRoutes handle its own auth) */}
        <Route path="/staff/*" element={<StaffRoutes />} />

        {/* 5️⃣ PATIENT ROUTES (Let PatientRoutes handle its own auth) */}
        <Route path="/patient/*" element={<PatientRoutes />} />

        {/* 6️⃣ PUBLIC — MUST BE LAST */}
        <Route path="/*" element={<PublicRoutes />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </Router>
  )
}

export default App