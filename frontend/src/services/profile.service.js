import axios from 'axios'

const API_TIMEOUT = 10000

const apiClient = axios.create({
  timeout: API_TIMEOUT
})

// Update profile - named export
export const updateProfileApi = async (backendUrl, formData, token) => {
  try {
    const response = await apiClient.post(
      `${backendUrl}/api/user/update-profile`,
      formData,
      { headers: { token } }
    )
    return {
      success: true,
      data: response.data,
      message: 'Profile updated successfully'
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Update failed',
      details: error.response?.data
    }
  }
}

// Get profile - named export
export const getProfileApi = async (backendUrl, token) => {
  try {
    const response = await apiClient.get(
      `${backendUrl}/api/user/profile`,
      { headers: { token } }
    )
    return {
      success: true,
      data: response.data
    }
  } catch (error) {
    return {
      success: false,
      error: 'Failed to fetch profile'
    }
  }
}

// Change password - named export
export const changePasswordApi = async (backendUrl, currentPassword, newPassword, token) => {
  try {
    const response = await apiClient.post(
      `${backendUrl}/api/user/change-password`,
      { currentPassword, newPassword },
      { headers: { token } }
    )
    return {
      success: true,
      message: 'Password changed successfully'
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || 'Password change failed'
    }
  }
}

// Keep the object export for backward compatibility
export const profileService = {
  update: updateProfileApi,
  get: getProfileApi,
  changePassword: changePasswordApi
}