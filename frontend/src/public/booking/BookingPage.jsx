import React, { useContext, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import FormWidget from './FormWidget'

const BookingPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { userData } = useContext(AppContext)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!userData) {
      navigate('/auth/login', { 
        state: { from: location.pathname } 
      })
    }
  }, [userData, navigate, location])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Book Your Appointment
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Follow the steps below to schedule your appointment
          </p>
        </div>

        {/* Booking Form Widget */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <FormWidget />
        </div>

        {/* Help Info */}
        <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-xl border">
          <h3 className="font-semibold mb-3">Need Assistance?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-medium">📞 Call Us</p>
              <p className="text-gray-600">(123) 456-7890</p>
            </div>
            <div>
              <p className="font-medium">🕒 Hours</p>
              <p className="text-gray-600">Mon-Fri: 8AM-8PM</p>
            </div>
            <div>
              <p className="font-medium">📍 Location</p>
              <p className="text-gray-600">123 Healthcare Avenue</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default BookingPage