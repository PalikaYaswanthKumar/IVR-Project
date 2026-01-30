import axios from 'axios'

// Create axios instance with defaults
const apiClient = axios.create({
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json'
  }
})

// Response interceptor for error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const getMyAppointments = (backendUrl, token) =>
  apiClient.get(`${backendUrl}/api/user/appointments`, {
    headers: { token }
  })

export const cancelAppointmentApi = (backendUrl, appointmentId, token) =>
  apiClient.post(
    `${backendUrl}/api/user/cancel-appointment`,
    { appointmentId },
    { headers: { token } }
  )

export const stripePaymentApi = (backendUrl, appointmentId, token) =>
  apiClient.post(
    `${backendUrl}/api/user/payment-stripe`,
    { appointmentId },
    { headers: { token } }
  )

export const razorpayOrderApi = (backendUrl, appointmentId, token) =>
  apiClient.post(
    `${backendUrl}/api/user/payment-razorpay`,
    { appointmentId },
    { headers: { token } }
  )

export const verifyRazorpayApi = (backendUrl, payload, token) =>
  apiClient.post(
    `${backendUrl}/api/user/verifyRazorpay`,
    payload,
    { headers: { token } }
  )

// Optional: Add more appointment-related functions
export const rescheduleAppointmentApi = (backendUrl, appointmentId, newSlot, token) =>
  apiClient.post(
    `${backendUrl}/api/user/reschedule-appointment`,
    { appointmentId, newSlot },
    { headers: { token } }
  )

export const getAppointmentDetails = (backendUrl, appointmentId, token) =>
  apiClient.get(
    `${backendUrl}/api/user/appointments/${appointmentId}`,
    { headers: { token } }
  )