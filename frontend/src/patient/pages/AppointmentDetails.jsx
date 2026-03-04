import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const AppointmentDetails = () => {
  const { appointmentId } = useParams()
  const navigate = useNavigate()
  const { backendUrl, token, userData } = useContext(AppContext)
  
  const [appointment, setAppointment] = useState(null)
  const [doctor, setDoctor] = useState(null)
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)
  const [cancelling, setCancelling] = useState(false)

  // Mock data for testing
  const mockAppointment = {
    _id: appointmentId || 'appt-123',
    patientId: userData?._id || 'patient-123',
    patientName: userData?.name || 'John Doe',
    doctorId: 'doctor-1',
    serviceId: 'service-1',
    date: '2024-01-20',
    time: '14:30',
    status: 'confirmed', // pending, confirmed, completed, cancelled, no-show
    notes: 'Patient reported mild fever and cough for 2 days. No previous history of similar symptoms.',
    symptoms: 'Fever (101°F), dry cough, headache, fatigue',
    diagnosis: 'Viral upper respiratory infection',
    prescription: 'Paracetamol 500mg - 1 tablet every 6 hours as needed for fever\nRest and plenty of fluids\nFollow up if symptoms worsen',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-18T14:20:00Z',
    paymentStatus: 'paid', // paid, pending, refunded
    amount: 500,
    paymentMethod: 'Credit Card',
    appointmentType: 'follow-up', // new, follow-up, emergency
    duration: '30 minutes',
    location: 'Main Clinic - Room 101',
    reminderSent: true,
    followUpDate: '2024-01-27'
  }

  const mockDoctor = {
    _id: 'doctor-1',
    name: 'Dr. Ramesh Kumar',
    speciality: 'General Physician',
    experience: '15 years',
    qualification: 'MBBS, MD (General Medicine)',
    image: '/default-doctor.png',
    rating: 4.8,
    languages: ['English', 'Hindi', 'Telugu'],
    about: 'Senior consultant with 15+ years of experience in general medicine. Special interest in infectious diseases.',
    contact: 'dr.ramesh@clinic.com',
    availability: 'Mon-Fri: 9AM-6PM, Sat: 9AM-1PM'
  }

  const mockService = {
    _id: 'service-1',
    name: 'General Consultation',
    description: 'Comprehensive health check-up and medical advice',
    category: 'Primary Care',
    duration: '30 minutes',
    price: 500,
    icon: '🏥'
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
    setCancelling(true)
    try {
      // TODO: Replace with real API call
      // const { data } = await axios.post(
      //   `${backendUrl}/api/appointments/${appointmentId}/cancel`,
      //   {},
      //   { headers: { token } }
      // )
      
      // Mock success
      setTimeout(() => {
        toast.success('Appointment cancelled successfully')
        setAppointment(prev => ({ ...prev, status: 'cancelled' }))
        setShowCancelConfirm(false)
        setCancelling(false)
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

  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        icon: '⏳',
        label: 'Pending Confirmation'
      },
      confirmed: {
        color: 'bg-green-100 text-green-800 border-green-200',
        icon: '✅',
        label: 'Confirmed'
      },
      completed: {
        color: 'bg-blue-100 text-blue-800 border-blue-200',
        icon: '🏁',
        label: 'Completed'
      },
      cancelled: {
        color: 'bg-red-100 text-red-800 border-red-200',
        icon: '❌',
        label: 'Cancelled'
      },
      'no-show': {
        color: 'bg-gray-100 text-gray-800 border-gray-200',
        icon: '😔',
        label: 'No Show'
      }
    }
    return configs[status] || configs.pending
  }

  const getPaymentStatusConfig = (status) => {
    const configs = {
      paid: { color: 'text-green-600 bg-green-50', icon: '💳', label: 'Paid' },
      pending: { color: 'text-yellow-600 bg-yellow-50', icon: '⏳', label: 'Pending' },
      refunded: { color: 'text-blue-600 bg-blue-50', icon: '↩️', label: 'Refunded' }
    }
    return configs[status] || configs.pending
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

  const statusConfig = getStatusConfig(appointment.status)
  const paymentConfig = getPaymentStatusConfig(appointment.paymentStatus)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        
        {/* Header with Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center text-sm text-gray-600 mb-4">
            <Link to="/patient/appointments" className="hover:text-primary">
              My Appointments
            </Link>
            <span className="mx-2">›</span>
            <span className="text-gray-900 font-medium">Appointment Details</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Appointment Details</h1>
              <p className="text-gray-600 mt-1">ID: {appointment._id}</p>
            </div>
            
            <div className="flex items-center gap-3">
              <span className={`px-4 py-2 rounded-full border ${statusConfig.color} flex items-center gap-2`}>
                <span>{statusConfig.icon}</span>
                <span className="font-medium">{statusConfig.label}</span>
              </span>
              
              <span className={`px-3 py-1 rounded-lg text-sm ${paymentConfig.color} flex items-center gap-1`}>
                <span>{paymentConfig.icon}</span>
                <span>{paymentConfig.label}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Main Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Appointment Summary Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-primary">📅</span>
                Appointment Summary
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex flex-col items-center justify-center">
                        <span className="text-lg font-bold text-blue-600">
                          {new Date(appointment.date).getDate()}
                        </span>
                        <span className="text-xs text-blue-500">
                          {new Date(appointment.date).toLocaleDateString('en-US', { month: 'short' })}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-lg">{formatDate(appointment.date)}</p>
                        <p className="text-gray-600">{formatTime(appointment.time)}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Duration</p>
                    <p className="font-medium text-lg">{appointment.duration}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Location</p>
                    <p className="font-medium">{appointment.location}</p>
                    <button
                      onClick={() => window.open('https://maps.google.com', '_blank')}
                      className="text-primary text-sm hover:underline mt-1"
                    >
                      Get Directions →
                    </button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Service</p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-xl">{service?.icon || '🏥'}</span>
                      </div>
                      <div>
                        <p className="font-medium">{service?.name}</p>
                        <p className="text-sm text-gray-600">{service?.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Amount</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-primary">₹{appointment.amount}</span>
                      <span className="text-sm text-gray-500">
                        ({appointment.paymentMethod})
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Appointment Type</p>
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm capitalize">
                      {appointment.appointmentType?.replace('-', ' ') || 'General'}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Patient Symptoms */}
              {appointment.symptoms && (
                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-gray-500 mb-2">Symptoms Reported</p>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700">{appointment.symptoms}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Doctor Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-primary">👨‍⚕️</span>
                Doctor Information
              </h2>
              
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={doctor?.image || '/default-doctor.png'}
                    alt={doctor?.name}
                    className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
                    onError={(e) => {
                      e.target.src = '/default-doctor.png'
                    }}
                  />
                </div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold">Dr. {doctor?.name}</h3>
                      <p className="text-gray-600 text-lg">{doctor?.speciality}</p>
                      
                      <div className="flex flex-wrap gap-3 mt-3">
                        <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                          <span className="text-blue-600">⭐</span>
                          <span className="font-medium">{doctor?.rating}</span>
                          <span className="text-sm text-gray-500">Rating</span>
                        </div>
                        
                        <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                          <span className="text-green-600">📅</span>
                          <span className="font-medium">{doctor?.experience}</span>
                          <span className="text-sm text-gray-500">Experience</span>
                        </div>
                        
                        <div className="flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full">
                          <span className="text-purple-600">🎓</span>
                          <span className="font-medium">{doctor?.qualification}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <button
                        onClick={() => {/* Add book another appointment with same doctor */}}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark text-sm"
                      >
                        Book Again
                      </button>
                      <button
                        onClick={() => {/* Add view doctor profile */}}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                  
                  {/* Doctor Bio */}
                  {doctor?.about && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-500 mb-2">About Doctor</p>
                      <p className="text-gray-700">{doctor.about}</p>
                    </div>
                  )}
                  
                  {/* Languages & Availability */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {doctor?.languages && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Languages</p>
                        <div className="flex flex-wrap gap-2">
                          {doctor.languages.map((lang, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {doctor?.availability && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Availability</p>
                        <p className="text-gray-700">{doctor.availability}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Medical Notes & Prescription */}
            {(appointment.notes || appointment.diagnosis || appointment.prescription) && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <span className="text-primary">📋</span>
                  Medical Notes
                </h2>
                
                <div className="space-y-6">
                  {appointment.notes && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Doctor's Notes</p>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-gray-700 whitespace-pre-line">{appointment.notes}</p>
                      </div>
                    </div>
                  )}
                  
                  {appointment.diagnosis && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Diagnosis</p>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <p className="text-gray-700">{appointment.diagnosis}</p>
                      </div>
                    </div>
                  )}
                  
                  {appointment.prescription && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Prescription</p>
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <p className="text-gray-700 whitespace-pre-line font-mono text-sm">
                          {appointment.prescription}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Appointment Timeline */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-primary">🕒</span>
                Appointment Timeline
              </h2>
              
              <div className="relative pl-8">
                {/* Vertical line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                
                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute -left-8 top-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white"></div>
                    <div>
                      <p className="font-medium">Appointment Created</p>
                      <p className="text-sm text-gray-500">
                        {new Date(appointment.createdAt).toLocaleString('en-US', {
                          dateStyle: 'medium',
                          timeStyle: 'short'
                        })}
                      </p>
                    </div>
                  </div>
                  
                  {appointment.reminderSent && (
                    <div className="relative">
                      <div className="absolute -left-8 top-1 w-4 h-4 bg-blue-500 rounded-full border-4 border-white"></div>
                      <div>
                        <p className="font-medium">Reminder Sent</p>
                        <p className="text-sm text-gray-500">24 hours before appointment</p>
                      </div>
                    </div>
                  )}
                  
                  {appointment.status === 'confirmed' && (
                    <div className="relative">
                      <div className="absolute -left-8 top-1 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white animate-pulse"></div>
                      <div>
                        <p className="font-medium">Upcoming Appointment</p>
                        <p className="text-gray-500">
                          {formatDate(appointment.date)} at {formatTime(appointment.time)}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Please arrive 15 minutes early
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {appointment.followUpDate && (
                    <div className="relative">
                      <div className="absolute -left-8 top-1 w-4 h-4 bg-purple-500 rounded-full border-4 border-white"></div>
                      <div>
                        <p className="font-medium">Follow-up Recommended</p>
                        <p className="text-gray-500">
                          {formatDate(appointment.followUpDate)}
                        </p>
                        <button
                          onClick={() => navigate('/booking', { 
                            state: { 
                              doctorId: appointment.doctorId,
                              serviceId: appointment.serviceId,
                              followUp: true 
                            } 
                          })}
                          className="text-primary text-sm hover:underline mt-1"
                        >
                          Book Follow-up →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Actions & Info */}
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                {appointment.status === 'confirmed' && (
                  <>
                    <Link
                      to={`/patient/appointments/${appointmentId}/reschedule`}
                      state={{
                        currentDate: appointment.date,
                        currentTime: appointment.time,
                        serviceId: appointment.serviceId,
                        doctorId: appointment.doctorId
                      }}
                      className="flex items-center gap-3 w-full px-4 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition group"
                    >
                      <span className="text-xl">📅</span>
                      <div className="flex-grow text-left">
                        <p className="font-medium">Reschedule</p>
                        <p className="text-sm opacity-80">Change date or time</p>
                      </div>
                    </Link>
                    
                    <button
                      onClick={() => setShowCancelConfirm(true)}
                      className="flex items-center gap-3 w-full px-4 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition"
                    >
                      <span className="text-xl">❌</span>
                      <div className="flex-grow text-left">
                        <p className="font-medium">Cancel Appointment</p>
                        <p className="text-sm opacity-80">Check refund policy</p>
                      </div>
                    </button>
                  </>
                )}
                
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-3 w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  <span className="text-xl">🖨️</span>
                  <div className="flex-grow text-left">
                    <p className="font-medium">Print Details</p>
                    <p className="text-sm opacity-80">Save as PDF</p>
                  </div>
                </button>
                
                <Link
                  to="/booking"
                  state={{ doctorId: appointment.doctorId, serviceId: appointment.serviceId }}
                  className="flex items-center gap-3 w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                >
                  <span className="text-xl">➕</span>
                  <div className="flex-grow text-left">
                    <p className="font-medium">Book New Appointment</p>
                    <p className="text-sm opacity-90">With same doctor</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Important Information */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-800 mb-4">Important Information</h3>
              
              <ul className="space-y-3 text-sm text-blue-700">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">⏰</span>
                  <span>Arrive 15 minutes before your appointment time</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">📋</span>
                  <span>Bring your ID, insurance card, and list of medications</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">💳</span>
                  <span>Payment must be completed before the appointment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">📞</span>
                  <span>Call (123) 456-7890 if running late</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5">🚫</span>
                  <span>Cancellations within 12 hours are non-refundable</span>
                </li>
              </ul>
            </div>

            {/* Clinic Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold mb-4">Clinic Information</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-gray-500 mt-0.5">🏥</span>
                  <div>
                    <p className="font-medium">MediCare Clinic</p>
                    <p className="text-gray-600">123 Healthcare Avenue</p>
                    <p className="text-gray-600">Medical District, City 12345</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">📞</span>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-600">(123) 456-7890</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">📧</span>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600">info@medicare.com</p>
                  </div>
                </div>
                
                <button
                  onClick={() => window.open('https://maps.google.com', '_blank')}
                  className="w-full mt-3 px-4 py-2 text-primary border border-primary rounded-lg hover:bg-primary hover:text-white transition flex items-center justify-center gap-2"
                >
                  <span>📍</span>
                  Get Directions
                </button>
              </div>
            </div>

            {/* Help & Support */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold mb-4">Need Help?</h3>
              
              <div className="space-y-3 text-sm">
                <button
                  onClick={() => {/* Add chat support */}}
                  className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                >
                  <span className="text-blue-500 text-lg">💬</span>
                  <div>
                    <p className="font-medium">Live Chat Support</p>
                    <p className="text-gray-500">Available 24/7</p>
                  </div>
                </button>
                
                <button
                  onClick={() => window.open('mailto:support@clinic.com')}
                  className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                >
                  <span className="text-green-500 text-lg">📧</span>
                  <div>
                    <p className="font-medium">Email Support</p>
                    <p className="text-gray-500">response within 2 hours</p>
                  </div>
                </button>
                
                <button
                  onClick={() => window.open('tel:+1234567890')}
                  className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                >
                  <span className="text-red-500 text-lg">📞</span>
                  <div>
                    <p className="font-medium">Emergency Hotline</p>
                    <p className="text-gray-500">(123) 456-7890</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Cancel Appointment</h3>
            
            <p className="text-gray-600 mb-6">
              Are you sure you want to cancel your appointment with Dr. {doctor?.name} on {formatDate(appointment.date)} at {formatTime(appointment.time)}?
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-700">
                ⚠️ Cancellations within 12 hours of the appointment time are non-refundable.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelConfirm(false)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                disabled={cancelling}
              >
                Go Back
              </button>
              
              <button
                onClick={handleCancelAppointment}
                disabled={cancelling}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
              </button>
            </div>
            
            <p className="text-center text-sm text-gray-500 mt-4">
              Consider <Link to={`/patient/appointments/${appointmentId}/reschedule`} className="text-primary hover:underline">rescheduling</Link> instead
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default AppointmentDetails