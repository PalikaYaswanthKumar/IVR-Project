import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import ServiceSelection from './ServiceSelection'
import DoctorSelection from './DoctorSelection'
import DatePicker from './DatePicker'
import TimeSlotPicker from './TimeSlotPicker'
import PatientForm from './PatientForm'
import BookingSummary from './BookingSummary'

const FormWidget = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    service: null,
    doctor: null,
    date: null,
    time: null,
    patient: null
  })

  const handleServiceSelect = (service) => {
    setBookingData(prev => ({ ...prev, service }))
    setStep(2)
  }

  const handleDoctorSelect = (doctor) => {
    setBookingData(prev => ({ ...prev, doctor }))
    setStep(3)
  }

  const handleDateSelect = (date) => {
    setBookingData(prev => ({ ...prev, date }))
    setStep(4)
  }

  const handleTimeSelect = (time) => {
    setBookingData(prev => ({ ...prev, time }))
    setStep(5)
  }

  const handlePatientSubmit = (patientData) => {
    setBookingData(prev => ({ ...prev, patient: patientData }))
    setStep(6)
  }

  const handleConfirmBooking = async () => {
    try {
      // Here you would call your API
      // const response = await axios.post('/api/appointments', bookingData)
      toast.success('Appointment booked successfully!')
      navigate('/patient/appointments')
    } catch (error) {
      toast.error('Failed to book appointment')
    }
  }

  const steps = [
    { number: 1, title: 'Service' },
    { number: 2, title: 'Doctor' },
    { number: 3, title: 'Date' },
    { number: 4, title: 'Time' },
    { number: 5, title: 'Details' },
    { number: 6, title: 'Review' }
  ]

  return (
    <div className="p-6">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          {steps.map((stepItem, index) => (
            <React.Fragment key={stepItem.number}>
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= stepItem.number
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {stepItem.number}
                </div>
                <span className="text-sm mt-2">{stepItem.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step > stepItem.number ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="mb-8">
        {step === 1 && (
          <ServiceSelection onServiceSelect={handleServiceSelect} />
        )}
        
        {step === 2 && (
          <DoctorSelection 
            serviceId={bookingData.service?._id} 
            onDoctorSelect={handleDoctorSelect}
          />
        )}
        
        {step === 3 && (
          <DatePicker onDateSelect={handleDateSelect} />
        )}
        
        {step === 4 && (
          <TimeSlotPicker onTimeSelect={handleTimeSelect} />
        )}
        
        {step === 5 && (
          <PatientForm 
            patientData={bookingData.patient}
            onSubmit={handlePatientSubmit}
          />
        )}
        
        {step === 6 && (
          <BookingSummary 
            bookingData={bookingData}
            onConfirm={handleConfirmBooking}
            onBack={() => setStep(5)}
          />
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6 border-t">
        {step > 1 && step < 6 && (
          <button
            onClick={() => setStep(step - 1)}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back
          </button>
        )}
        
        {step < 5 && (
          <button
            onClick={() => {
              // Validate current step
              if (step === 1 && !bookingData.service) {
                toast.warning('Please select a service')
                return
              }
              if (step === 2 && !bookingData.doctor) {
                toast.warning('Please select a doctor')
                return
              }
              if (step === 3 && !bookingData.date) {
                toast.warning('Please select a date')
                return
              }
              if (step === 4 && !bookingData.time) {
                toast.warning('Please select a time')
                return
              }
              setStep(step + 1)
            }}
            className="ml-auto px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
          >
            Next
          </button>
        )}
      </div>
    </div>
  )
}

export default FormWidget