import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'
import PublicRoutes from './routes/PublicRoutes'
import PatientRoutes from './routes/PatientRoutes'
import AuthRoutes from './routes/AuthRoutes'

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    <span className="ml-3">Loading...</span>
  </div>
)

function App() {
  const { userData, isLoading } = useContext(AppContext)

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <Router>
      <Routes>
        {/* DEFAULT ROUTE: Redirect root to /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        
        {/* Public routes */}
        <Route path="/*" element={<PublicRoutes />} />
        
        {/* Authentication routes */}
        <Route path="/auth/*" element={<AuthRoutes />} />
        
        {/* Protected patient routes */}
        <Route 
          path="/patient/*" 
          element={
            userData 
              ? <PatientRoutes /> 
              : <Navigate to="/auth/login" replace />
          } 
        />
      </Routes>
    </Router>
  )
}

export default App