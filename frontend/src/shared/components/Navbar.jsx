// src/shared/components/Navbar.jsx
import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const Navbar = () => {
  const { userData, logout } = useContext(AppContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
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

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary font-medium">
              About
            </Link>
            <Link to="/doctors" className="text-gray-700 hover:text-primary font-medium">
              Doctors
            </Link>
            <Link to="/booking" className="text-gray-700 hover:text-primary font-medium">
              Book Now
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
                  <span className="text-gray-700 font-medium">
                    Hi, {userData.name?.split(' ')[0] || 'User'}
                  </span>
                </div>
                <Link 
                  to="/patient/appointments" 
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/auth/login" 
                  className="px-4 py-2 text-primary border border-primary rounded-lg hover:bg-primary/10"
                >
                  Login
                </Link>
                <Link 
                  to="/auth/login?mode=signup" 
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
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