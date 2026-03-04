import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const RescheduleAppointment = () => {
  const { appointmentId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { backendUrl, token, userData } = useContext(AppContext)
  
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [appointment, setAppointment] = useState(null)
  const [doctor, setDoctor] = useState(null)
  const [service, setService] = useState(null)
  
  // New slot selection states
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [availableSlots, setAvailableSlots] = useState([])
  const [availableDates, setAvailableDates] = useState([])
  
  // Get data from location state (if coming from appointment details)
  const {
    currentDate,
    currentTime,
    serviceId,
    doctorId
  } = location.state || {}

  // Mock data for testing
  const mockAppointment = {
    _id: appointmentId || 'appt-123',
    patientId: userData?._id || 'patient-123',
    doctorId: doctorId || 'doctor-1',
    serviceId: serviceId || 'service-1',
    date: currentDate || '2024-01-15',
    time: currentTime || '14:30',
    status: 'confirmed'
  }

  const mockDoctor = {
    _id: doctorId || 'doctor-1',
    name: 'Dr. Ramesh Kumar',
    speciality: 'General Physician',
    image: '/default-doctor.png'
  }

  const mockService = {
    _id: serviceId || 'service-1',
    name: 'General Consultation',
    price: 500
  }

  // Generate mock availability
  const generateMockSlots = () => {
    const slots = []
    const today = new Date()
    
    // Generate next 14 days
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      // Skip weekends for demo
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        const dateStr = date.toISOString().split('T')[0]
        const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
        
        slots.push({
          date: dateStr,
          times: times,
          available: true
        })
        
        setAvailableDates(prev => [...prev, dateStr])
      }
    }
    
    setAvailableSlots(slots)
  }

  useEffect(() => {
    fetchAppointmentDetails()
    generateMockSlots()
  }, [appointmentId])

  const fetchAppointmentDetails = async () => {
    setLoading(true)
    try {
      // TODO: Replace with real API call
      // const { data } = await axios.get(
      //   `${backendUrl}/api/appointments/${appointmentId}`,
      //   { headers: { token } }
      // )
      
      // For now, use mock data
      setTimeout(() => {
        setAppointment(mockAppointment)
        setDoctor(mockDoctor)
        setService(mockService)
        setSelectedDate(currentDate || '2024-01-16') // Set tomorrow as default
        setLoading(false)
      }, 500)
      
    } catch (error) {
      console.error('Error fetching appointment:', error)
      toast.error('Failed to load appointment details')
      setLoading(false)
    }
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setSelectedTime(null) // Reset time when date changes
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
  }

  const handleReschedule = async () => {
    if (!selectedDate || !selectedTime) {
      toast.warning('Please select both date and time')
      return
    }

    if (selectedDate === appointment.date && selectedTime === appointment.time) {
      toast.warning('Please select a different date or time')
      return
    }

    setProcessing(true)
    try {
      // TODO: Replace with real API call
      // const { data } = await axios.post(
      //   `${backendUrl}/api/appointments/${appointmentId}/reschedule`,
      //   { newDate: selectedDate, newTime: selectedTime },
      //   { headers: { token } }
      // )
      
      // Mock success response
      setTimeout(() => {
        toast.success(
          <div>
            <p>✅ Appointment rescheduled successfully!</p>
            <p className="text-sm">
              New appointment: {formatDate(selectedDate)} at {formatTime(selectedTime)}
            </p>
          </div>
        )
        
        // Navigate back to appointment details
        navigate(`/patient/appointments/${appointmentId}`)
      }, 1000)
      
    } catch (error) {
      console.error('Error rescheduling:', error)
      toast.error('Failed to reschedule appointment')
      setProcessing(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  const getAvailableTimes = () => {
    if (!selectedDate) return []
    const slot = availableSlots.find(s => s.date === selectedDate)
    return slot ? slot.times : []
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading appointment details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="mb-8">
          <Link 
            to={`/patient/appointments/${appointmentId}`}
            className="text-primary hover:underline flex items-center gap-2"
          >
            ← Back to Appointment
          </Link>
          <h1 className="text-3xl font-bold mt-2">Reschedule Appointment</h1>
          <p className="text-gray-600 mt-2">
            Select a new date and time for your appointment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Current Appointment & Doctor */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Current Appointment Card */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Current Appointment</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-700 mb-1">Current Date & Time</p>
                  <p className="text-lg font-medium">
                    {formatDate(appointment.date)} at {formatTime(appointment.time)}
                  </p>
                </div>
                
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Service</p>
                  <p className="text-lg font-medium">{service?.name}</p>
                  <p className="text-sm text-gray-600">₹{service?.price}</p>
                </div>
              </div>
            </div>

            {/* Doctor Information */}
            <div className="bg-white rounded-2xl shadow p-6">
              <div className="flex items-center gap-6">
                <img
                  src={doctor?.image || '/default-doctor.png'}
                  alt={doctor?.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow"
                />
                <div>
                  <h3 className="text-xl font-bold">Dr. {doctor?.name}</h3>
                  <p className="text-gray-600">{doctor?.speciality}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    You are rescheduling with the same doctor
                  </p>
                </div>
              </div>
            </div>

            {/* New Slot Selection */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-semibold mb-6">Select New Date & Time</h2>
              
              {/* Date Selection */}
              <div className="mb-8">
                <h3 className="font-medium mb-4">Select Date</h3>
                <div className="grid grid-cols-7 gap-2">
                  {availableDates.slice(0, 14).map((date, index) => {
                    const isSelected = selectedDate === date
                    const dateObj = new Date(date)
                    const isToday = index === 0
                    
                    return (
                      <button
                        key={date}
                        onClick={() => handleDateSelect(date)}
                        className={`p-3 rounded-lg text-center transition-all ${
                          isSelected
                            ? 'bg-primary text-white'
                            : isToday
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                      >
                        <div className="text-sm font-medium">
                          {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                        </div>
                        <div className="text-lg font-bold mt-1">
                          {dateObj.getDate()}
                        </div>
                        <div className="text-xs">
                          {dateObj.toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                        {isToday && (
                          <div className="text-xs mt-1 text-blue-600">Today</div>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Time Selection */}
              {selectedDate && (
                <div>
                  <h3 className="font-medium mb-4">Select Time Slot</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Available slots for {formatDate(selectedDate)}
                  </p>
                  
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {getAvailableTimes().map((time) => {
                      const isSelected = selectedTime === time
                      const isSameAsCurrent = selectedDate === appointment.date && time === appointment.time
                      
                      return (
                        <button
                          key={time}
                          onClick={() => !isSameAsCurrent && handleTimeSelect(time)}
                          disabled={isSameAsCurrent}
                          className={`p-3 rounded-lg text-center transition-all ${
                            isSelected
                              ? 'bg-primary text-white'
                              : isSameAsCurrent
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                        >
                          {formatTime(time)}
                          {isSameAsCurrent && (
                            <div className="text-xs text-gray-500 mt-1">Current</div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Important Notes */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
              <h3 className="font-semibold text-yellow-800 mb-3">Important Notes</h3>
              <ul className="text-sm text-yellow-700 space-y-2">
                <li>• Rescheduling must be done at least 24 hours before the appointment</li>
                <li>• You can only reschedule to available slots</li>
                <li>• If you need to change doctor or service, please cancel and book new appointment</li>
                <li>• Rescheduling fee may apply for last-minute changes</li>
              </ul>
            </div>
          </div>

          {/* Right Column - Summary & Actions */}
          <div className="space-y-6">
            
            {/* New Appointment Summary */}
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-semibold mb-4">New Appointment Summary</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Doctor</p>
                  <p className="font-medium">Dr. {doctor?.name}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Service</p>
                  <p className="font-medium">{service?.name}</p>
                  <p className="text-sm text-gray-600">₹{service?.price}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">New Date & Time</p>
                  {selectedDate && selectedTime ? (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="font-medium text-green-700">
                        {formatDate(selectedDate)} at {formatTime(selectedTime)}
                      </p>
                    </div>
                  ) : (
                    <p className="text-gray-400 italic">Not selected</p>
                  )}
                </div>
                
                <div className="pt-4 border-t">
                  <div className="flex justify-between">
                    <span className="font-medium">Rescheduling Fee</span>
                    <span className="text-green-600">₹0</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold mt-2">
                    <span>Total</span>
                    <span className="text-primary">₹{service?.price || '500'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-2xl shadow p-6">
              <div className="space-y-3">
                <button
                  onClick={handleReschedule}
                  disabled={!selectedDate || !selectedTime || processing}
                  className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {processing ? 'Processing...' : 'Confirm Reschedule'}
                </button>
                
                <button
                  onClick={() => navigate(`/patient/appointments/${appointmentId}`)}
                  className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
              
              {(!selectedDate || !selectedTime) && (
                <p className="text-sm text-gray-500 mt-3 text-center">
                  Please select date and time to continue
                </p>
              )}
            </div>

            {/* Availability Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-800 mb-3">Doctor's Availability</h3>
              
              <div className="space-y-2 text-sm text-blue-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Available slots shown in green</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                  <span>Gray slots are unavailable</span>
                </div>
                <div className="pt-2 mt-2 border-t border-blue-200">
                  <p className="font-medium">Next Available Dates:</p>
                  <p className="text-xs">Showing next 14 working days</p>
                </div>
              </div>
            </div>

            {/* Help Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
              <h3 className="font-semibold mb-3">Need Help?</h3>
              
              <div className="space-y-2 text-sm">
                <button
                  onClick={() => {/* Add chat support */}}
                  className="w-full text-left text-blue-600 hover:text-blue-800"
                >
                  💬 Chat with Support
                </button>
                <button
                  onClick={() => window.open('tel:+1234567890')}
                  className="w-full text-left text-blue-600 hover:text-blue-800"
                >
                  📞 Call (123) 456-7890
                </button>
                <Link
                  to="/patient/appointments"
                  className="block w-full text-blue-600 hover:text-blue-800"
                >
                  📋 View All Appointments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RescheduleAppointment