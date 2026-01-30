import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets' // Assuming you have assets

const TopDoctors = () => {
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)
  const [topDoctors, setTopDoctors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (doctors.length > 0) {
      // Sort by rating/experience or get first 8 available doctors
      const availableDoctors = doctors
        .filter(doc => doc.available || doc.isActive) // Add more conditions if needed
        .slice(0, 8)
      
      setTopDoctors(availableDoctors)
    }
    setLoading(false)
  }, [doctors])

  // Handle image error
  const handleImageError = (e) => {
    e.target.src = assets.doc1 || '/default-doctor.png'
    e.target.className = 'w-full h-48 object-cover bg-gray-200'
  }

  // Handle doctor click
  const handleDoctorClick = (doctorId) => {
    // Check which route you have:
    // Option 1: Direct booking
    // navigate(`/booking/${doctorId}`)
    
    // Option 2: Doctor details page
    // navigate(`/doctors/${doctorId}`)
    
    // Option 3: Appointment page (your current)
    navigate(`/appointment/${doctorId}`)
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return (
      <div className="my-16 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
        <p className="mt-3 text-gray-500">Loading top doctors...</p>
      </div>
    )
  }

  if (topDoctors.length === 0) {
    return (
      <div className="my-16 text-center">
        <p className="text-gray-500">No doctors available at the moment.</p>
        <button
          onClick={() => navigate('/doctors')}
          className="mt-4 text-primary hover:underline"
        >
          Browse all doctors
        </button>
      </div>
    )
  }

  return (
    <section className="my-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Our <span className="text-primary">Top Doctors</span>
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Highly recommended specialists with excellent patient reviews
        </p>
      </div>

      {/* Doctors Grid - FIXED: Changed grid-cols-auto to valid class */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 sm:px-0">
        {topDoctors.map((doctor) => (
          <div
            key={doctor._id}
            onClick={() => handleDoctorClick(doctor._id)}
            className="group bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
          >
            {/* Doctor Image */}
            <div className="h-64 bg-gradient-to-br from-blue-50 to-gray-100 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={doctor.image || assets.doc1}
                alt={`Dr. ${doctor.name}`}
                onError={handleImageError}
              />
              
              {/* Availability Badge */}
              <div className="absolute top-3 left-3">
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                  doctor.available
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    doctor.available ? 'bg-green-500' : 'bg-gray-400'
                  }`}></span>
                  {doctor.available ? 'Available Today' : 'Check Schedule'}
                </div>
              </div>
            </div>

            {/* Doctor Info */}
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-900">
                {doctor.name}
              </h3>
              <p className="text-gray-600 mb-2">{doctor.speciality}</p>
              
              {/* Additional Info */}
              <div className="flex items-center justify-between mb-4">
                {doctor.experience && (
                  <span className="text-sm text-gray-500">
                    {doctor.experience}+ years experience
                  </span>
                )}
                {doctor.rating && (
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-medium">{doctor.rating}</span>
                    <span className="text-gray-400 text-sm">({doctor.reviews || 0})</span>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <button className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition">
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-12">
        <button
          onClick={() => {
            navigate('/doctors')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
        >
          View All Doctors
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </section>
  )
}

export default TopDoctors