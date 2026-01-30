import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { AppContext } from '../../context/AppContext'

const ServiceSelection = ({ onServiceSelect }) => {
  const { backendUrl } = useContext(AppContext)
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedService, setSelectedService] = useState(null)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/services`)
      if (data.success) {
        setServices(data.services || [])
      }
    } catch (error) {
      console.error('Failed to fetch services:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleServiceSelect = (service) => {
    setSelectedService(service)
    onServiceSelect(service)
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        <p className="mt-2 text-gray-500">Loading services...</p>
      </div>
    )
  }

  return (
    <div>
      <h3 className="text-xl font-semibold mb-6">Select Service</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <div
            key={service._id}
            onClick={() => handleServiceSelect(service)}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              selectedService?._id === service._id
                ? 'border-primary bg-blue-50'
                : 'border-gray-200 hover:border-primary'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                {service.icon ? (
                  <img src={service.icon} alt={service.name} className="w-8 h-8" />
                ) : (
                  <span className="text-xl">🏥</span>
                )}
              </div>
              <div>
                <h4 className="font-medium">{service.name}</h4>
                <p className="text-sm text-gray-600">{service.description}</p>
                {service.price && (
                  <p className="text-primary font-semibold mt-1">₹{service.price}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServiceSelection