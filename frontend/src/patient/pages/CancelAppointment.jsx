import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const CancelAppointment = () => {
  const { appointmentId } = useParams()
  const navigate = useNavigate()
  const { backendUrl, token, userData } = useContext(AppContext)
  
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)
  const [appointment, setAppointment] = useState(null)
  const [doctor, setDoctor] = useState(null)
  const [service, setService] = useState(null)
  const [cancellationReason, setCancellationReason] = useState('')
  const [selectedOption, setSelectedOption] = useState('')
  
  // Cancellation options
  const cancellationOptions = [
    { id: 'schedule-conflict', label: 'Schedule conflict', description: 'I have another commitment' },
    { id: 'found-other-doctor', label: 'Found another doctor', description: 'Decided to see another specialist' },
    { id: 'feeling-better', label: 'Feeling better', description: 'No longer need medical attention' },
    { id: 'financial-reasons', label: 'Financial reasons', description: 'Unable to afford the appointment' },
    { id: 'clinic-location', label: 'Clinic location', description: 'Location is not convenient' },
    { id: 'doctor-availability', label: 'Doctor availability', description: 'Need appointment at different time' },
    { id: 'other', label: 'Other reason', description: 'Please specify below' }
  ]

  // Mock data for testing
  const mockAppointment = {
    _id: appointmentId || 'appt-123',
    patientId: userData?._id || 'patient-123',
    doctorId: 'doctor-1',
    serviceId: 'service-1',
    date: '2024-01-15',
    time: '14:30',
    status: 'confirmed',
    amount: 500,
    paymentStatus: 'paid',
    createdAt: '2024-01-10T10:30:00Z'
  }

  const mockDoctor = {
    _id: 'doctor-1',
    name: 'Dr. Ramesh Kumar',
    speciality: 'General Physician',
    image: '/default-doctor.png'
  }

  const mockService = {
    _id: 'service-1',
    name: 'General Consultation',
    price: 500
  }

  useEffect(() => {
    fetchAppointmentDetails()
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
        setLoading(false)
      }, 500)
      
    } catch (error) {
      console.error('Error fetching appointment:', error)
      toast.error('Failed to load appointment details')
      setLoading(false)
    }
  }

  const handleCancelAppointment = async () => {
    if (!selectedOption && !cancellationReason.trim()) {
      toast.warning('Please select a cancellation reason or provide details')
      return
    }

    if (!window.confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
      return
    }

    setCancelling(true)
    try {
      // TODO: Replace with real API call
      // const { data } = await axios.post(
      //   `${backendUrl}/api/appointments/${appointmentId}/cancel`,
      //   { 
      //     reason: selectedOption === 'other' ? cancellationReason : cancellationOptions.find(opt => opt.id === selectedOption)?.label,
      //     details: cancellationReason 
      //   },
      //   { headers: { token } }
      // )
      
      // Mock success response
      setTimeout(() => {
        toast.success(
          <div>
            <p>✅ Appointment cancelled successfully!</p>
            <p className="text-sm">Refund (if applicable) will be processed within 5-7 business days.</p>
          </div>
        )
        
        // Navigate back to appointments list
        navigate('/patient/appointments')
      }, 1000)
      
    } catch (error) {
      console.error('Error cancelling appointment:', error)
      toast.error('Failed to cancel appointment')
      setCancelling(false)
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

  const calculateRefund = () => {
    const appointmentDate = new Date(appointment.date + 'T' + appointment.time)
    const now = new Date()
    const hoursDifference = (appointmentDate - now) / (1000 * 60 * 60)
    
    if (hoursDifference >= 24) {
      return { percentage: 100, amount: appointment.amount * 0.9 } // 90% refund (10% processing fee)
    } else if (hoursDifference >= 12) {
      return { percentage: 50, amount: appointment.amount * 0.5 } // 50% refund
    } else {
      return { percentage: 0, amount: 0 } // No refund
    }
  }

  const getRefundStatus = () => {
    const refund = calculateRefund()
    if (refund.percentage === 100) return 'full-refund'
    if (refund.percentage === 50) return 'partial-refund'
    return 'no-refund'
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

  if (!appointment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Appointment Not Found</h2>
          <p className="text-gray-500 mb-4">The appointment you're looking for doesn't exist.</p>
          <Link to="/patient/appointments" className="text-primary hover:underline">
            ← Back to My Appointments
          </Link>
        </div>
      </div>
    )
  }

  const refundInfo = calculateRefund()
  const refundStatus = getRefundStatus()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Header */}
        <div className="mb-8">
          <Link 
            to={`/patient/appointments/${appointmentId}`}
            className="text-primary hover:underline flex items-center gap-2"
          >
            ← Back to Appointment
          </Link>
          <h1 className="text-3xl font-bold mt-2">Cancel Appointment</h1>
          <p className="text-gray-600 mt-2">
            Please tell us why you're cancelling this appointment
          </p>
        </div>

        <div className="space-y-8">
          
          {/* Appointment Summary */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-6">Appointment Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                <p className="text-lg font-medium">
                  {formatDate(appointment.date)} at {formatTime(appointment.time)}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Doctor</p>
                <div className="flex items-center gap-3">
                  <img
                    src={doctor?.image || '/default-doctor.png'}
                    alt={doctor?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium">Dr. {doctor?.name}</p>
                    <p className="text-sm text-gray-600">{doctor?.speciality}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Service</p>
                <p className="font-medium">{service?.name}</p>
                <p className="text-sm text-gray-600">₹{service?.price}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Payment Status</p>
                <p className={`font-medium capitalize ${
                  appointment.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {appointment.paymentStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Refund Information */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-6">Cancellation Policy</h2>
            
            <div className={`p-6 rounded-lg ${
              refundStatus === 'full-refund' ? 'bg-green-50 border border-green-200' :
              refundStatus === 'partial-refund' ? 'bg-yellow-50 border border-yellow-200' :
              'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  refundStatus === 'full-refund' ? 'bg-green-100 text-green-600' :
                  refundStatus === 'partial-refund' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {refundStatus === 'full-refund' ? '✓' : 
                   refundStatus === 'partial-refund' ? '⚠' : '✗'}
                </div>
                <div>
                  <h3 className="font-bold text-lg">
                    {refundStatus === 'full-refund' ? 'Full Refund Available' :
                     refundStatus === 'partial-refund' ? 'Partial Refund Available' :
                     'No Refund Available'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {refundStatus === 'full-refund' ? 
                      'Cancel at least 24 hours before appointment for full refund (minus ₹50 processing fee)' :
                     refundStatus === 'partial-refund' ?
                      'Cancel 12-24 hours before appointment for 50% refund' :
                      'Cancellations within 12 hours of appointment are non-refundable'}
                  </p>
                </div>
              </div>
              
              {refundInfo.percentage > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Estimated Refund</p>
                      <p className="text-2xl font-bold text-green-600">₹{refundInfo.amount}</p>
                      <p className="text-sm text-gray-500">
                        ({refundInfo.percentage}% of ₹{appointment.amount})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Processing Time</p>
                      <p className="font-medium">5-7 business days</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Cancellation Timeline */}
            <div className="mt-6">
              <h4 className="font-medium mb-3">Cancellation Timeline</h4>
              <div className="flex items-center justify-between text-sm">
                <div className="text-center">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600">✓</span>
                  </div>
                  <p className="font-medium">24+ hours before</p>
                  <p className="text-gray-500">Full refund</p>
                </div>
                <div className="flex-1 h-1 bg-gray-200"></div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-yellow-600">⚠</span>
                  </div>
                  <p className="font-medium">12-24 hours before</p>
                  <p className="text-gray-500">50% refund</p>
                </div>
                <div className="flex-1 h-1 bg-gray-200"></div>
                <div className="text-center">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-red-600">✗</span>
                  </div>
                  <p className="font-medium">Less than 12 hours</p>
                  <p className="text-gray-500">No refund</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cancellation Reason */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-6">Why are you cancelling?</h2>
            
            <div className="space-y-3 mb-6">
              {cancellationOptions.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition ${
                    selectedOption === option.id
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="cancellationReason"
                    value={option.id}
                    checked={selectedOption === option.id}
                    onChange={(e) => {
                      setSelectedOption(e.target.value)
                      if (e.target.value !== 'other') {
                        setCancellationReason('')
                      }
                    }}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <p className="font-medium">{option.label}</p>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                </label>
              ))}
            </div>

            {/* Additional Details */}
            {selectedOption === 'other' && (
              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">
                  Please provide details
                </label>
                <textarea
                  value={cancellationReason}
                  onChange={(e) => setCancellationReason(e.target.value)}
                  placeholder="Tell us why you're cancelling..."
                  rows="3"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  maxLength="500"
                />
                <p className="text-sm text-gray-500 mt-1">
                  {cancellationReason.length}/500 characters
                </p>
              </div>
            )}
          </div>

          {/* Important Notes */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
            <h3 className="font-semibold text-yellow-800 mb-3">Important Notes</h3>
            <ul className="text-sm text-yellow-700 space-y-2">
              <li>• Cancellation is permanent and cannot be undone</li>
              <li>• You will need to book a new appointment if you need to see the doctor</li>
              <li>• Refunds (if applicable) will be processed to your original payment method</li>
              <li>• For emergency cancellations, please call (123) 456-7890</li>
              <li>• Consider rescheduling instead if you still need medical attention</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => navigate(`/patient/appointments/${appointmentId}`)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
              >
                Go Back
              </button>
              
              <button
                onClick={handleCancelAppointment}
                disabled={cancelling || (!selectedOption && !cancellationReason.trim())}
                className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {cancelling ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
            
            {(!selectedOption && !cancellationReason.trim()) && (
              <p className="text-sm text-gray-500 mt-3 text-center">
                Please select a cancellation reason to continue
              </p>
            )}
            
            {/* Consider Rescheduling */}
            <div className="mt-6 pt-6 border-t text-center">
              <p className="text-gray-600 mb-3">Need to see the doctor at a different time?</p>
              <Link
                to={`/patient/appointments/${appointmentId}/reschedule`}
                state={{
                  currentDate: appointment.date,
                  currentTime: appointment.time,
                  serviceId: appointment.serviceId,
                  doctorId: appointment.doctorId
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition"
              >
                Reschedule Instead
              </Link>
            </div>
          </div>

          {/* Help Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <h3 className="font-semibold text-blue-800 mb-3">Need Help?</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <button
                onClick={() => {/* Add chat support */}}
                className="p-3 bg-white border border-blue-200 rounded-lg text-blue-700 hover:bg-blue-50"
              >
                💬 Live Chat Support
              </button>
              <button
                onClick={() => window.open('tel:+1234567890')}
                className="p-3 bg-white border border-blue-200 rounded-lg text-blue-700 hover:bg-blue-50"
              >
                📞 Call (123) 456-7890
              </button>
              <Link
                to="/patient/appointments"
                className="p-3 bg-white border border-blue-200 rounded-lg text-blue-700 hover:bg-blue-50 text-center"
              >
                📋 View All Appointments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CancelAppointment