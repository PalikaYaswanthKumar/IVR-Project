// src/staff/pages/StaffDashboard.jsx - WITH API
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getStaffAppointments, getStaffProfile } from '../../services/staff.service';

const StaffDashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    completed: 0,
    pending: 0,
    cancelled: 0
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Get user profile
      const profileRes = await getStaffProfile();
      setUser(profileRes.data.staff);
      
      // Get today's appointments
      const today = new Date().toISOString().split('T')[0];
      const appointmentsRes = await getStaffAppointments({ date: today });
      const appointments = appointmentsRes.data.appointments || [];
      
      // Calculate stats
      const todayStats = {
        todayAppointments: appointments.length,
        completed: appointments.filter(a => a.status === 'completed').length,
        pending: appointments.filter(a => a.status === 'pending').length,
        cancelled: appointments.filter(a => a.status === 'cancelled').length
      };
      
      setStats(todayStats);
      setRecentAppointments(appointments.slice(0, 5)); // Get first 5
      
    } catch (error) {
      console.error('Dashboard data fetch error:', error);
      
      // Fallback to mock data
      const storedUser = localStorage.getItem('userData');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      
      // Mock appointments for demo
      const mockAppointments = [
        {
          id: 1,
          patientName: 'John Doe',
          service: 'General Checkup',
          time: '09:00 AM',
          status: 'confirmed'
        },
        {
          id: 2,
          patientName: 'Jane Smith',
          service: 'Dermatology',
          time: '10:30 AM',
          status: 'pending'
        }
      ];
      
      setRecentAppointments(mockAppointments);
      setStats({
        todayAppointments: 8,
        completed: 3,
        pending: 4,
        cancelled: 1
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/staff/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, <span className="font-semibold">{user?.name}</span>
          </p>
        </div>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="font-semibold text-blue-600">
                {user?.name?.charAt(0) || 'S'}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium">{user?.role}</p>
              {user?.specialization && (
                <p className="text-xs text-gray-500">{user.specialization}</p>
              )}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium mb-2">Today's Appointments</h3>
          <p className="text-3xl font-bold">{stats.todayAppointments}</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium mb-2">Completed</h3>
          <p className="text-3xl font-bold">{stats.completed}</p>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium mb-2">Pending</h3>
          <p className="text-3xl font-bold">{stats.pending}</p>
        </div>
        
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-medium mb-2">Cancelled</h3>
          <p className="text-3xl font-bold">{stats.cancelled}</p>
        </div>
      </div>

      {/* Today's Appointments Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-900">Today's Appointments</h2>
            <Link 
              to="/staff/appointments" 
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View All
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Time</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Patient</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Service</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    No appointments scheduled for today
                  </td>
                </tr>
              ) : (
                recentAppointments.map((appointment) => (
                  <tr key={appointment.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4 font-medium">{appointment.time}</td>
                    <td className="p-4">{appointment.patientName}</td>
                    <td className="p-4">{appointment.service}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <Link 
                        to={`/staff/appointments/${appointment.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Patients Today</span>
              <span className="font-semibold">{stats.todayAppointments}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Completion Rate</span>
              <span className="font-semibold text-green-600">
                {stats.todayAppointments > 0 
                  ? `${Math.round((stats.completed / stats.todayAppointments) * 100)}%`
                  : '0%'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Avg. Time/Appointment</span>
              <span className="font-semibold">32 min</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 md:col-span-2">
          <h3 className="font-semibold text-gray-900 mb-4">Upcoming Schedule</h3>
          <div className="space-y-4">
            {recentAppointments.slice(0, 3).map((apt, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-medium">{apt.time.split(':')[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium">{apt.patientName}</p>
                    <p className="text-sm text-gray-500">{apt.service}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;