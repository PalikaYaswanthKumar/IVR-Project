import axios from 'axios'

export const registerApi = (backendUrl, payload) => {
  return axios.post(`${backendUrl}/api/user/register`, payload)
}

export const loginApi = (backendUrl, payload) => {
  return axios.post(`${backendUrl}/api/user/login`, payload)
}
