import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'

const SpecialityMenu = () => {
  const navigate = useNavigate()
  const [activeSpeciality, setActiveSpeciality] = useState(null)

  const specialities = [
    { 
      name: 'General Physician', 
      image: assets.General_physician,
      description: 'Primary care & routine checkups',
      doctorCount: 25
    },
    { 
      name: 'Gynecologist', 
      image: assets.Gynecologist,
      description: "Women's health & pregnancy",
      doctorCount: 18
    },
    { 
      name: 'Dermatologist', 
      image: assets.Dermatologist,
      description: 'Skin, hair & nail care',
      doctorCount: 15
    },
    { 
      name: 'Pediatrician', 
      image: assets.Pediatricians,
      description: 'Child healthcare & growth',
      doctorCount: 22
    },
    { 
      name: 'Neurologist', 
      image: assets.Neurologist,
      description: 'Brain & nervous system',
      doctorCount: 12
    },
    { 
      name: 'Gastroenterologist', 
      image: assets.Gastroenterologist,
      description: 'Digestive system health',
      doctorCount: 14
    },
    { 
      name: 'Cardiologist', 
      image: '❤️', // You can add a heart icon asset
      description: 'Heart & blood vessels',
      doctorCount: 16
    },
    { 
      name: 'Orthopedic', 
      image: '🦴', // You can add a bone icon asset
      description: 'Bones, joints & muscles',
      doctorCount: 20
    },
  ]

  const handleSpecialityClick = (speciality) => {
    setActiveSpeciality(speciality.name)
    navigate(`/doctors?speciality=${encodeURIComponent(speciality.name)}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id='speciality' className='py-16 bg-gray-50'>
      
      <div className='container mx-auto px-4'>
        {/* Header */}
        <div className='text-center mb-12'>
          <h2 className='text-4xl font-bold text-gray-900 mb-3'>
            Browse by <span className='text-primary'>Specialization</span>
          </h2>
          <p className='text-gray-600 max-w-2xl mx-auto'>
            Connect with specialists who match your healthcare needs
          </p>
        </div>

        {/* Specialities Grid */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-6'>
          {specialities.map((item, index) => (
            <div
              key={index}
              onClick={() => handleSpecialityClick(item)}
              onMouseEnter={() => setActiveSpeciality(item.name)}
              onMouseLeave={() => setActiveSpeciality(null)}
              className={`flex flex-col items-center cursor-pointer p-4 rounded-2xl transition-all duration-300 ${
                activeSpeciality === item.name
                  ? 'bg-white shadow-xl border-2 border-primary'
                  : 'bg-white shadow-md hover:shadow-xl'
              }`}
            >
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-3 transition-all ${
                activeSpeciality === item.name
                  ? 'bg-primary/10 scale-110'
                  : 'bg-gray-100'
              }`}>
                {typeof item.image === 'string' && item.image.length <= 2 ? (
                  <span className="text-3xl">{item.image}</span>
                ) : (
                  <img 
                    className='w-12 h-12 object-contain' 
                    src={item.image} 
                    alt={item.name}
                    onError={(e) => {
                      e.target.src = '/default-speciality.png'
                    }}
                  />
                )}
              </div>
              
              <p className='font-semibold text-gray-800 text-center text-sm mb-1'>
                {item.name}
              </p>
              
              <p className='text-xs text-gray-500 text-center mb-2'>
                {item.description}
              </p>
              
              {item.doctorCount && (
                <div className='text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full'>
                  {item.doctorCount} doctors
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className='text-center mt-12'>
          <button
            onClick={() => navigate('/doctors')}
            className='inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all'
          >
            View All Specializations
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default SpecialityMenu