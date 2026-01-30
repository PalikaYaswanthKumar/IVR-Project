import React from 'react'
import { useNavigate } from 'react-router-dom'

const BookingSummary = ({ bookingData, onConfirm, onBack }) => {
  const navigate = useNavigate()

  const calculateTotal = () => {
    let total = 0
    if (bookingData.service?.price) {
      total += parseFloat(bookingData.service.price)
    }
    if (bookingData.doctor?.fee) {
      total += parseFloat(bookingData.doctor.fee)
    }
    return total || 100 // Default fee
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Not selected'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Review & Confirm</h3>
      
      <div className="space-y-6">
        {/* Appointment Details */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h4 className="font-semibold text-lg mb-4">Appointment Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Service</p>
              <p className="font-medium">
                {bookingData.service?.name || 'Not selected'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Doctor</p>
              <p className="font-medium">
                {bookingData.doctor ? `Dr. ${bookingData.doctor.name}` : 'Not selected'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Date</p>
              <p className="font-medium">{formatDate(bookingData.date)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Time</p>
              <p className="font-medium">{bookingData.time || 'Not selected'}</p>
            </div>
          </div>
        </div>

        {/* Patient Details */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h4 className="font-semibold text-lg mb-4">Patient Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium">{bookingData.patient?.name || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{bookingData.patient?.email || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium">{bookingData.patient?.phone || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Age & Gender</p>
              <p className="font-medium">
                {bookingData.patient?.age ? `${bookingData.patient.age} years` : 'Not provided'}
                {bookingData.patient?.gender ? `, ${bookingData.patient.gender}` : ''}
              </p>
            </div>
            {bookingData.patient?.symptoms && (
              <div className="col-span-1 md:col-span-2">
                <p className="text-sm text-gray-500">Symptoms / Reason</p>
                <p className="font-medium">{bookingData.patient.symptoms}</p>
              </div>
            )}
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h4 className="font-semibold text-lg mb-4">Pricing</h4>
          <div className="space-y-2">
            {bookingData.service?.price && (
              <div className="flex justify-between">
                <span>{bookingData.service.name}</span>
                <span>₹{bookingData.service.price}</span>
              </div>
            )}
            {bookingData.doctor?.fee && (
              <div className="flex justify-between">
                <span>Doctor Consultation Fee</span>
                <span>₹{bookingData.doctor.fee}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-gray-500">
              <span>Platform Fee</span>
              <span>₹0</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span className="text-primary">₹{calculateTotal()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
          <h4 className="font-semibold text-yellow-800 mb-2">Important Notes</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Please arrive 15 minutes before your appointment</li>
            <li>• Bring your ID and any previous medical records</li>
            <li>• Cancellations must be made at least 24 hours in advance</li>
            <li>• Late arrivals may result in rescheduling</li>
          </ul>
        </div>

        {/* Terms and Conditions */}
        <div className="text-sm text-gray-600">
          <label className="flex items-start">
            <input
              type="checkbox"
              required
              className="mt-1 mr-2"
              id="terms"
            />
            <span>
              I agree to the{' '}
              <button
                type="button"
                onClick={() => navigate('/terms')}
                className="text-primary hover:underline"
              >
                Terms & Conditions
              </button>
              {' '}and understand that this appointment is subject to clinic policies.
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button
            onClick={onBack}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Back to Edit
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition"
          >
            Confirm & Book Appointment
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingSummary