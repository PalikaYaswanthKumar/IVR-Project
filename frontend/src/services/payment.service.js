import axios from 'axios'

export const verifyStripePayment = (backendUrl, payload, token) => {
  return axios.post(
    `${backendUrl}/api/user/verifyStripe`,
    payload,
    { headers: { token } }
  )
}
