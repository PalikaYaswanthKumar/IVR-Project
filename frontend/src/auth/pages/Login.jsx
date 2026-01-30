import React, { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import { loginApi, registerApi } from '../../services/auth.service'

const Login = () => {

  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const { backendUrl, token, setToken } = useContext(AppContext)
  const navigate = useNavigate()
  const location = useLocation()

  // Get redirect path from URL query or default to home
  const from = location.state?.from?.pathname || '/'

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const submitHandler = async (e) => {
    e.preventDefault()

    try {
      const apiCall =
        mode === 'signup'
          ? registerApi(backendUrl, form)
          : loginApi(backendUrl, {
              email: form.email,
              password: form.password
            })

      const { data } = await apiCall

      if (data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        toast.success(mode === 'signup' ? 'Account created successfully!' : 'Login successful!')
        
        // Redirect after successful login/signup
        navigate(from, { replace: true })
      } else {
        toast.error(data.message)
      }

    } catch (err) {
      toast.error(err.response?.data?.message || err.message)
    }
  }

  // Remove the auto-redirect useEffect
  // useEffect(() => {
  //   if (token) {
  //     navigate('/')
  //   }
  // }, [token])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submitHandler} className="w-full max-w-md">
        <div className="flex flex-col gap-4 p-8 bg-white border rounded-xl shadow-lg">

          <h2 className="text-2xl font-semibold text-center">
            {mode === 'signup' ? 'Create Account' : 'Login to Your Account'}
          </h2>

          <p className="text-sm text-gray-500 text-center">
            {mode === 'signup' 
              ? 'Sign up to book appointments and manage your health' 
              : 'Log in to book appointments and view your dashboard'}
          </p>

          {mode === 'signup' && (
            <div className="form-group">
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                placeholder="John Doe"
                value={form.name}
                onChange={e => handleChange('name', e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => handleChange('email', e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="form-group">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => handleChange('password', e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              minLength={6}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition duration-200"
          >
            {mode === 'signup' ? 'Create Account' : 'Login'}
          </button>

          <div className="text-center mt-4">
            {mode === 'signup' ? (
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <button 
                  type="button"
                  onClick={() => setMode('login')} 
                  className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                >
                  Login here
                </button>
              </p>
            ) : (
              <p className="text-sm text-gray-600">
                New user?{' '}
                <button 
                  type="button"
                  onClick={() => setMode('signup')} 
                  className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                >
                  Create an account
                </button>
              </p>
            )}
          </div>

          <div className="text-center mt-2">
            <button 
              type="button"
              onClick={() => navigate('/')} 
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ← Back to home
            </button>
          </div>

        </div>
      </form>
    </div>
  )
}

export default Login