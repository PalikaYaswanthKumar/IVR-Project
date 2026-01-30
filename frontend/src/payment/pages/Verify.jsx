import React, { useContext, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import { verifyStripePayment } from '../../services/payment.service'

const Verify = () => {

  const [searchParams] = useSearchParams()
  const success = searchParams.get('success')
  const appointmentId = searchParams.get('appointmentId')

  const { backendUrl, token } = useContext(AppContext)
  const navigate = useNavigate()

  const verifyPayment = async () => {
    try {
      const { data } = await verifyStripePayment(
        backendUrl,
        { success, appointmentId },
        token
      )

      data.success
        ? toast.success(data.message)
        : toast.error(data.message)

      navigate('/my-appointments')

    } catch (err) {
      toast.error(err.message)
      navigate('/my-appointments')
    }
  }

  useEffect(() => {
    if (token && appointmentId && success) {
      verifyPayment()
    }
  }, [token, appointmentId, success])

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-20 h-20 border-4 border-gray-300 border-t-primary rounded-full animate-spin"></div>
    </div>
  )
}

export default Verify
