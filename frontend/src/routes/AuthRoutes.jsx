import { Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Login from '../auth/pages/Login'

const AuthRoutes = () => {
  const { token, userData, isLoading } = useContext(AppContext)

  // ⏳ Wait for context hydration
  if (isLoading) {
    return <div style={{ padding: 20 }}>Loading...</div>
  }

  const isLoggedIn = token && userData

  return (
    <Routes>
      {/* If already logged in, redirect away from auth pages */}
      <Route
        path="/"
        element={
          isLoggedIn
            ? <Navigate to="/" replace />
            : <Navigate to="/auth/login" replace />
        }
      />

      <Route
        path="/login"
        element={
          isLoggedIn
            ? <Navigate to="/" replace />
            : <Login />
        }
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  )
}

export default AuthRoutes
