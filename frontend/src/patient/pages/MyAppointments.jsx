import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
import {
  getMyAppointments,
  cancelAppointmentApi,
  stripePaymentApi,
  razorpayOrderApi,
  verifyRazorpayApi
} from '../../services/appointments.service'

const MyAppointments = () => {

  const { backendUrl, token } = useContext(AppContext)
  const [appointments, setAppointments] = useState([])
  const [paymentId, setPaymentId] = useState(null)

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

  const formatDate = (slotDate) => {
    const [day, month, year] = slotDate.split('_')
    return `${day} ${months[Number(month)]} ${year}`
  }

  const loadAppointments = async () => {
    try {
      const { data } = await getMyAppointments(backendUrl, token)
      setAppointments(data.appointments.reverse())
    } catch (err) {
      toast.error(err.message)
    }
  }

  const cancelAppointment = async (id) => {
    try {
      const { data } = await cancelAppointmentApi(backendUrl, id, token)
      data.success ? toast.success(data.message) : toast.error(data.message)
      loadAppointments()
    } catch (err) {
      toast.error(err.message)
    }
  }

  const initRazorpay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,
      handler: async (response) => {
        const { data } = await verifyRazorpayApi(backendUrl, response, token)
        if (data.success) loadAppointments()
      }
    }
    new window.Razorpay(options).open()
  }

  const payWithRazorpay = async (id) => {
    const { data } = await razorpayOrderApi(backendUrl, id, token)
    data.success ? initRazorpay(data.order) : toast.error(data.message)
  }

  const payWithStripe = async (id) => {
    const { data } = await stripePaymentApi(backendUrl, id, token)
    data.success
      ? window.location.replace(data.session_url)
      : toast.error(data.message)
  }

  useEffect(() => {
    if (token) loadAppointments()
  }, [token])

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-lg font-semibold border-b pb-3 mt-10">
        My Appointments
      </h2>

      {appointments.map((item) => (
        <div key={item._id} className="flex gap-6 py-6 border-b">
          <img src={item.docData.image} className="w-32 bg-[#EAEFFF]" />

          <div className="flex-1 text-sm">
            <p className="text-base font-semibold">{item.docData.name}</p>
            <p>{item.docData.speciality}</p>
            <p className="mt-2">
              <b>Date & Time:</b> {formatDate(item.slotDate)} | {item.slotTime}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            {!item.payment && !item.cancelled && (
              <>
                {paymentId !== item._id && (
                  <button
                    onClick={() => setPaymentId(item._id)}
                    className="border py-2 rounded hover:bg-primary hover:text-white"
                  >
                    Pay Online
                  </button>
                )}
                {paymentId === item._id && (
                  <>
                    <button onClick={() => payWithStripe(item._id)}>
                      <img src={assets.stripe_logo} className="h-5 mx-auto" />
                    </button>
                    <button onClick={() => payWithRazorpay(item._id)}>
                      <img src={assets.razorpay_logo} className="h-5 mx-auto" />
                    </button>
                  </>
                )}
              </>
            )}

            {item.payment && <span className="text-green-600">Paid</span>}
            {item.isCompleted && <span className="text-green-500">Completed</span>}
            {item.cancelled && <span className="text-red-500">Cancelled</span>}

            {!item.cancelled && !item.isCompleted && (
              <button
                onClick={() => cancelAppointment(item._id)}
                className="border py-2 rounded hover:bg-red-600 hover:text-white"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default MyAppointments
