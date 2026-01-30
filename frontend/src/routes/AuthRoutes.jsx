import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../auth/pages/Login'

const AuthRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/auth/login" replace />} />
    <Route path="/login" element={<Login />} />
    {/* Redirect any unmatched auth routes to login */}
    <Route path="*" element={<Navigate to="/auth/login" replace />} />
  </Routes>
)

export default AuthRoutes