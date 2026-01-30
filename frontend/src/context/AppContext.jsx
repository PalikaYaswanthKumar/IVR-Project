import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'

export const AppContext = createContext()

const AppContextProvider = (props) => {

    const currencySymbol = '₹'
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [doctors, setDoctors] = useState([])
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '')
    const [userData, setUserData] = useState(null) // Changed from false to null
    const [isLoading, setIsLoading] = useState(true) // Add loading state

    // Getting Doctors using API
    const getDoctosData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/list')
            if (data.success) {
                setDoctors(data.doctors)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    // Getting User Profile using API
    const loadUserProfileData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/get-profile', { 
                headers: { token } 
            })

            if (data.success) {
                setUserData(data.userData)
            } else {
                setUserData(null)
                localStorage.removeItem('token')
                setToken('')
            }
        } catch (error) {
            console.log(error)
            setUserData(null)
            localStorage.removeItem('token')
            setToken('')
        } finally {
            setIsLoading(false) // Mark loading as complete
        }
    }

    // Login function
    const login = async (credentials) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/login', credentials)
            if (data.success) {
                localStorage.setItem('token', data.token)
                setToken(data.token)
                setUserData(data.user)
                toast.success('Login successful!')
                return { success: true, data }
            } else {
                toast.error(data.message)
                return { success: false, error: data.message }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
            return { success: false, error: error.message }
        }
    }

    // Logout function
    const logout = () => {
        localStorage.removeItem('token')
        setToken('')
        setUserData(null)
        toast.success('Logged out successfully')
    }

    useEffect(() => {
        getDoctosData()
    }, [])

    useEffect(() => {
        if (token) {
            loadUserProfileData()
        } else {
            // If no token, skip loading
            setIsLoading(false)
        }
    }, [token])

    const value = {
        doctors, 
        getDoctosData,
        currencySymbol,
        backendUrl,
        token, 
        setToken,
        userData, 
        setUserData, 
        loadUserProfileData,
        login,
        logout,
        isLoading // Export loading state
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}

export default AppContextProvider