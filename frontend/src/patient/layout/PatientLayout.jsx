import React, { useContext } from 'react'
import { Link, useNavigate, Outlet } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const PatientLayout = () => {
  const { userData, logout } = useContext(AppContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Patient Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-8">
              <Link
                to="/patient/appointments"
                className="text-xl font-bold text-primary"
              >
                Patient Portal
              </Link>

              <nav className="hidden md:flex items-center gap-6">
                <Link to="/patient/appointments" className="text-gray-700 hover:text-primary">
                  My Appointments
                </Link>
                <Link to="/patient/profile" className="text-gray-700 hover:text-primary">
                  My Profile
                </Link>
                <Link to="/booking" className="text-gray-700 hover:text-primary">
                  Book New
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:block">
                <span className="text-gray-600">Welcome, </span>
                <span className="font-medium">
                  {userData?.name || 'Patient'}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Patient Footer */}
      <footer className="bg-white border-t py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} MediCare Patient Portal. All rights reserved.</p>
          <p className="mt-2">
            For emergencies, call: <span className="font-medium">(123) 456-7891</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default PatientLayout
