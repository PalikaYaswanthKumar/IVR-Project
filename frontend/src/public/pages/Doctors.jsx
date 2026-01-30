import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import { SPECIALITIES } from '../config/specialities'

const Doctors = () => {

  const { speciality } = useParams()
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)

  const [filteredDoctors, setFilteredDoctors] = useState([])
  const [showFilter, setShowFilter] = useState(false)

  useEffect(() => {
    if (speciality) {
      setFilteredDoctors(
        doctors.filter(doc => doc.speciality === speciality)
      )
    } else {
      setFilteredDoctors(doctors)
    }
  }, [doctors, speciality])

  const handleFilterClick = (spec) => {
    speciality === spec
      ? navigate('/doctors')
      : navigate(`/doctors/${spec}`)
  }

  return (
    <section>

      <p className="text-gray-600">
        Browse through the doctors specialist.
      </p>

      <div className="flex flex-col sm:flex-row gap-5 mt-5">

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilter(!showFilter)}
          className={`sm:hidden py-1 px-3 border rounded text-sm ${
            showFilter ? 'bg-primary text-white' : ''
          }`}
        >
          Filters
        </button>

        {/* Filters */}
        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? 'flex' : 'hidden sm:flex'
          }`}
        >
          {SPECIALITIES.map((spec) => (
            <p
              key={spec}
              onClick={() => handleFilterClick(spec)}
              className={`pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
                ${speciality === spec ? 'bg-[#E2E5FF] text-black' : ''}
              `}
            >
              {spec}
            </p>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-auto gap-4 gap-y-6">

          {filteredDoctors.map((doc) => (
            <div
              key={doc._id}
              onClick={() => {
                navigate(`/appointment/${doc._id}`)
                window.scrollTo(0, 0)
              }}
              className="border border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition"
            >
              <img src={doc.image} alt={doc.name} className="bg-[#EAEFFF]" />

              <div className="p-4">
                <div className={`flex items-center gap-2 text-sm ${
                  doc.available ? 'text-green-500' : 'text-gray-500'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    doc.available ? 'bg-green-500' : 'bg-gray-500'
                  }`} />
                  {doc.available ? 'Available' : 'Not Available'}
                </div>

                <p className="text-lg font-medium text-[#262626]">
                  {doc.name}
                </p>
                <p className="text-sm text-[#5C5C5C]">
                  {doc.speciality}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Doctors
