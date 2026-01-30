import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets' // Assuming you have assets

const RelatedDoctors = ({ speciality, docId }) => {
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)
  const [relatedDoctors, setRelatedDoctors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const filtered = doctors.filter(
        doc =>
          doc.speciality === speciality &&
          doc._id !== docId &&
          doc.available
      )
      setRelatedDoctors(filtered.slice(0, 4))
    }
    setLoading(false)
  }, [doctors, speciality, docId])

  if (loading) {
    return (
      <div className="my-16 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        <p className="mt-2 text-gray-500">Loading similar doctors...</p>
      </div>
    )
  }

  if (relatedDoctors.length === 0) {
    return null
  }

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-[#262626]'>
      
      <h1 className='text-3xl font-bold'>Similar <span className='text-primary'>Doctors</span></h1>
      <p className='sm:w-1/3 text-center text-gray-600'>
        Other specialists in {speciality} you might consider.
      </p>

      <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-5'>
        {relatedDoctors.map(doc => (
          <div
            key={doc._id}
            onClick={() => {
              navigate(`/appointment/${doc._id}`)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className='border border-gray-200 rounded-xl cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white group'
          >
            <div className="h-48 bg-gradient-to-br from-blue-50 to-gray-100 overflow-hidden">
              <img 
                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                src={doc.image || assets.doc1 || '/default-doctor.png'} 
                alt={doc.name}
                onError={(e) => {
                  e.target.src = '/default-doctor.png'
                }}
              />
            </div>

            <div className='p-5'>
              <div className='flex items-center justify-between mb-2'>
                <div className='flex items-center gap-2'>
                  <span className={`w-2 h-2 rounded-full ${doc.available ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                  <span className={`text-sm ${doc.available ? 'text-green-600' : 'text-gray-500'}`}>
                    {doc.available ? 'Available Today' : 'Check Availability'}
                  </span>
                </div>
                {doc.experience && (
                  <span className='text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded'>
                    {doc.experience}+ years
                  </span>
                )}
              </div>

              <p className='text-lg font-semibold text-gray-800'>{doc.name}</p>
              <p className='text-sm text-gray-600 mb-1'>{doc.speciality}</p>
              
              {doc.qualification && (
                <p className='text-xs text-gray-500 mb-3'>{doc.qualification}</p>
              )}

              <div className="flex items-center justify-between mt-4">
                {doc.fee && (
                  <span className="font-bold text-gray-800">
                    ₹{doc.fee}
                    <span className="text-xs text-gray-500 font-normal"> / consultation</span>
                  </span>
                )}
                <button className='bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-dark transition'>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate(`/doctors?speciality=${speciality}`)}
        className='mt-8 border-2 border-primary text-primary px-8 py-3 rounded-full font-medium hover:bg-primary hover:text-white transition-all duration-300'
      >
        View All {speciality} Doctors →
      </button>
    </div>
  )
}

export default RelatedDoctors