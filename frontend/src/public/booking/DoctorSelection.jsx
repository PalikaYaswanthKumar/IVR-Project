import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { AppContext } from '../../context/AppContext'

const DoctorSelection = ({ serviceId, onDoctorSelect }) => {
  const { backendUrl, doctors } = useContext(AppContext)
  const [filteredDoctors, setFilteredDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState(null)

  useEffect(() => {
    if (serviceId && doctors.length > 0) {
      const filtered = doctors.filter(doc => 
        doc.speciality === serviceId || doc.serviceIds?.includes(serviceId)
      )
      setFilteredDoctors(filtered)
    } else {
      setFilteredDoctors(doctors.slice(0, 6))
    }
  }, [serviceId, doctors])

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor)
    onDoctorSelect(doctor)
  }

  return (
    <div>
      <h3 className="text-xl font-semibold mb-6">Select Doctor</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDoctors.map((doctor) => (
          <div
            key={doctor._id}
            onClick={() => handleDoctorSelect(doctor)}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              selectedDoctor?._id === doctor._id
                ? 'border-primary bg-blue-50'
                : 'border-gray-200 hover:border-primary'
            }`}
          >
            <div className="flex items-center gap-3">
              <img
                src={doctor.image || '/default-doctor.png'}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover"
                onError={(e) => {
                  e.target.src = '/default-doctor.png'
                }}
              />
              <div>
                <h4 className="font-medium">Dr. {doctor.name}</h4>
                <p className="text-sm text-gray-600">{doctor.speciality}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                    Available
                  </span>
                  {doctor.experience && (
                    <span className="text-xs text-gray-500">
                      {doctor.experience}+ years
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DoctorSelection