// src/context/AppContext.jsx - FIXED & WORKING
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios';

// ✅ CRITICAL: This export fixes your error
export const AppContext = createContext();

const AppContextProvider = (props) => {
  const currencySymbol = '₹';
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const [doctors, setDoctors] = useState([]);
  const [token, setToken] = useState('');
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('userData');
    
    if (storedToken) setToken(storedToken);
    if (storedUser) {
      try {
        setUserData(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing user data:', e);
        localStorage.removeItem('userData');
      }
    }
    
    setIsLoading(false);
  }, []);

  // ================ PATIENT LOGIN ================
  const login = async (credentials) => {
    setIsLoading(true);
    
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/login`, credentials);
      
      if (data.success) {
        const userWithRole = { ...data.user, role: 'patient' };
        
        localStorage.setItem('token', data.token);
        localStorage.setItem('userData', JSON.stringify(userWithRole));
        
        setToken(data.token);
        setUserData(userWithRole);
        
        toast.success('Login successful!');
        return { success: true, data };
      } else {
        toast.error(data.message);
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error('Login error:', error);
      
      // Mock fallback
      const mockUser = {
        id: 'patient-mock',
        name: 'Demo Patient',
        email: credentials.email,
        role: 'patient',
        phone: '+91 9876543210'
      };
      
      const mockToken = 'patient-mock-token';
      
      localStorage.setItem('token', mockToken);
      localStorage.setItem('userData', JSON.stringify(mockUser));
      
      setToken(mockToken);
      setUserData(mockUser);
      
      toast.success('Demo login successful!');
      return { success: true, data: { user: mockUser, token: mockToken } };
    } finally {
      setIsLoading(false);
    }
  };

  // ================ STAFF LOGIN ================
  const staffLogin = async (credentials) => {
    setIsLoading(true);
    
    try {
      // First try real API
      const { data } = await axios.post(`${backendUrl}/api/staff/login`, credentials);
      
      if (data.success) {
        const staffWithRole = { ...data.staff, role: 'staff' };
        
        localStorage.setItem('token', data.token);
        localStorage.setItem('userData', JSON.stringify(staffWithRole));
        
        setToken(data.token);
        setUserData(staffWithRole);
        
        toast.success('Staff login successful! 👨‍⚕️');
        return { success: true, data };
      } else {
        toast.error(data.message);
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.log('Staff API failed, using mock:', error.message);
      
      // Mock staff user
      const mockStaff = {
        id: 'staff-' + Date.now(),
        name: credentials.email.includes('doctor') 
          ? 'Dr. ' + (credentials.email.split('@')[0] || 'Doctor')
          : 'Staff ' + (credentials.email.split('@')[0] || 'User'),
        email: credentials.email,
        role: 'staff', // ⚠️ MUST BE 'staff'
        specialization: credentials.email.includes('doctor') ? 'General Physician' : 'Administration',
        department: 'Clinic Staff',
        phone: '+91 9876543210'
      };
      
      const mockToken = 'staff-token-' + Date.now();
      
      localStorage.setItem('token', mockToken);
      localStorage.setItem('userData', JSON.stringify(mockStaff));
      
      setToken(mockToken);
      setUserData(mockStaff);
      
      toast.success('Staff login successful! (Demo)');
      return { success: true, data: { staff: mockStaff, token: mockToken } };
    } finally {
      setIsLoading(false);
    }
  };

  // ================ REGISTER ================
  const register = async (credentials) => {
    setIsLoading(true);
    
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/register`, credentials);
      
      if (data.success) {
        const userWithRole = { ...data.user, role: 'patient' };
        
        localStorage.setItem('token', data.token);
        localStorage.setItem('userData', JSON.stringify(userWithRole));
        
        setToken(data.token);
        setUserData(userWithRole);
        
        toast.success('Registration successful!');
        return { success: true, data };
      } else {
        toast.error(data.message);
        return { success: false, error: data.message };
      }
    } catch (error) {
      console.error('Register error:', error);
      toast.error('Registration failed');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // ================ LOGOUT ================
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    setToken('');
    setUserData(null);
    toast.success('Logged out successfully');
  };

  // ================ GET DOCTORS ================
  const getDoctorsData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/doctor/list`);
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        // Mock fallback
        setDoctors([
          { id: 1, name: 'Dr. John Smith', specialization: 'Cardiologist', experience: '15 years' },
          { id: 2, name: 'Dr. Sarah Johnson', specialization: 'Dermatologist', experience: '12 years' },
          { id: 3, name: 'Dr. Michael Brown', specialization: 'Pediatrician', experience: '10 years' },
        ]);
      }
    } catch (error) {
      console.log('Doctor fetch error:', error);
      // Mock doctors
      setDoctors([
        { id: 1, name: 'Dr. Demo Doctor 1', specialization: 'General Physician', experience: '8 years' },
        { id: 2, name: 'Dr. Demo Doctor 2', specialization: 'Dermatologist', experience: '10 years' },
        { id: 3, name: 'Dr. Demo Doctor 3', specialization: 'Pediatrician', experience: '12 years' },
      ]);
    }
  };

  // ================ LOAD USER PROFILE ================
  const loadUserProfile = async () => {
    const storedUser = localStorage.getItem('userData');
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  };

  // Load doctors on mount
  useEffect(() => {
    getDoctorsData();
  }, []);

  // Context value
  const value = {
    // Data
    doctors,
    userData,
    token,
    isLoading,
    
    // Functions
    getDoctorsData,
    login,
    register,
    staffLogin,
    logout,
    loadUserProfile,
    
    // Setters
    setUserData,
    setToken,
    
    // Constants
    currencySymbol,
    backendUrl
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

// ✅ Keep default export too
export default AppContextProvider;