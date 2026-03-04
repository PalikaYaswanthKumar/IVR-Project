// src/auth/pages/Login.jsx - SINGLE LOGIN FOR ALL
import { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('patient'); // 'patient', 'staff', 'admin'
  const [loading, setLoading] = useState(false);
  
  const { login, staffLogin } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let result;
      
      // Choose login function based on userType
      if (userType === 'patient') {
        result = await login({ email, password });
      } else {
        // staff or admin - use staffLogin
        result = await staffLogin({ email, password });
      }

      if (result.success) {
        const user = result.data.user || result.data.staff;
        
        // Redirect based on role
        setTimeout(() => {
          if (user.role === 'patient') {
            navigate('/patient/dashboard');
          } else if (user.role === 'staff' || user.role === 'admin') {
            navigate('/staff/dashboard');
          } else {
            navigate('/');
          }
        }, 500);
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Back</h2>
        
        {/* User Type Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">I am a:</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setUserType('patient')}
              className={`flex-1 py-3 rounded-lg border ${
                userType === 'patient'
                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              👤 Patient
            </button>
            <button
              type="button"
              onClick={() => setUserType('staff')}
              className={`flex-1 py-3 rounded-lg border ${
                userType === 'staff'
                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
            >
              👨‍⚕️ Clinic Staff
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-400"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>
            {userType === 'patient' ? (
              <>New patient? <a href="/register" className="text-blue-600">Create account</a></>
            ) : (
              <>Clinic staff access only. Contact admin for credentials.</>
            )}
          </p>
        </div>

        {/* Quick Login for Testing */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-2">Quick Test:</p>
          <div className="space-y-2">
            <button
              onClick={() => {
                setUserType('patient');
                setEmail('patient@example.com');
                setPassword('password');
              }}
              className="w-full text-left px-3 py-2 text-sm bg-white border rounded"
            >
              👤 Patient: patient@example.com
            </button>
            <button
              onClick={() => {
                setUserType('staff');
                setEmail('doctor@clinic.com');
                setPassword('password');
              }}
              className="w-full text-left px-3 py-2 text-sm bg-white border rounded"
            >
              👨‍⚕️ Doctor: doctor@clinic.com
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;