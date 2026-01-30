import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Header = () => {
  const navigate = useNavigate()

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-primary to-primary-dark rounded-lg px-6 md:px-10 lg:px-20 py-10 md:py-16">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-white rounded-full"></div>
      </div>

      <div className="relative flex flex-col md:flex-row items-center">
        
        {/* Left Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight mb-4">
            Smart Healthcare <br />
            <span className="text-accent">Booking Made Easy</span>
          </h1>

          <p className="text-white/90 text-lg mb-8 max-w-lg">
            Book doctor appointments easily and securely. 
            Choose from verified healthcare professionals near you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate('/doctors')}
              className="bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-accent-dark transition-colors flex items-center justify-center gap-2"
            >
              <img className="w-5" src={assets.chat_icon} alt="Doctors" />
              Find Doctors
            </button>

            <button
              onClick={() => navigate('/login')}
              className="bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors"
            >
              Login to Book
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex items-center gap-6 text-white/80">
            <div className="flex items-center gap-2">
              <img className="w-5" src={assets.shield_icon} alt="Secure" />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <img className="w-5" src={assets.clock_icon} alt="Fast" />
              <span>Instant Confirmation</span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <img
              className="w-full max-w-md rounded-2xl shadow-2xl"
              src={assets.header_img}
              alt="Doctor appointment booking"
            />

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-bold text-primary">
                  Live Availability
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Header
