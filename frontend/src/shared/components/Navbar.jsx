// In src/shared/components/Navbar.jsx - FIXED VERSION
import React, { useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const Navbar = () => {
  const { userData, logout } = useContext(AppContext)
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Check if we're in staff/admin area
  const isStaffArea = location.pathname.startsWith('/staff') || location.pathname.startsWith('/admin')
  
  // Don't show public navbar in staff/admin areas
  if (isStaffArea) {
    return null
  }

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={assets.logo} alt="Logo" className="h-10 w-10" />
            <span className="text-xl font-bold text-gray-800">
              Prescript<span className="text-primary">o</span>
            </span>
          </Link>

          {/* Navigation Links - FIXED: Removed duplicate Staff Portal link */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium">
              Home
            </Link>
            
            {/* Show different links based on role */}
            {userData?.role === 'patient' && (
              <>
                <Link to="/patient/appointments" className="text-gray-700 hover:text-primary font-medium">
                  My Appointments
                </Link>
                <Link to="/patient/profile" className="text-gray-700 hover:text-primary font-medium">
                  Profile
                </Link>
              </>
            )}
            
            {/* ⚠️ REMOVED: Staff Portal link from here (it's in the button section) */}
            
            {/* Public links for everyone */}
            <Link to="/doctors" className="text-gray-700 hover:text-primary font-medium">
              Doctors
            </Link>
            <Link to="/booking" className="text-gray-700 hover:text-primary font-medium">
              Book Now
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary font-medium">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary font-medium">
              Contact
            </Link>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            {userData ? (
              <>
                <div className="hidden md:flex items-center gap-2">
                  <img 
                    src={assets.profile_pic} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex flex-col">
                    <span className="text-gray-700 font-medium text-sm">
                      {userData.name?.split(' ')[0] || 'User'}
                    </span>
                    <span className="text-xs text-gray-500 capitalize">
                      {userData.role}
                      {userData.specialization && ` • ${userData.specialization}`}
                    </span>
                  </div>
                </div>
                
                {/* ROLE-BASED DASHBOARD BUTTON - Only one button here */}
                {userData.role === 'patient' && (
                  <Link 
                    to="/patient/appointments" 
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                  >
                    Patient Dashboard
                  </Link>
                )}
                
                {(userData.role === 'staff' || userData.role === 'admin') && (
                  <Link 
                    to="/staff/dashboard" 
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                  >
                    Staff Dashboard {/* ⚠️ Changed from "Staff Portal" */}
                  </Link>
                )}
                
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Staff Login Button */}
                <Link 
                  to="/staff/login" 
                  className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 text-sm"
                >
                  Staff Login
                </Link>
                
                {/* Patient Login Button */}
                <Link 
                  to="/auth/login" 
                  className="px-4 py-2 text-primary border border-primary rounded-lg hover:bg-primary/10 text-sm"
                >
                  Patient Login
                </Link>
                
                <Link 
                  to="/auth/login?mode=signup" 
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden">
            <img src={assets.menu_icon} alt="Menu" className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar