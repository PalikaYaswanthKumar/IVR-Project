// src/admin/pages/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminStats } from '../../services/admin.service';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStaff: 0,
    totalServices: 0,
    todayAppointments: 0,
    totalPatients: 0,
    recentActivities: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getAdminStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Fetch stats error:', error);
      // Mock data
      setStats({
        totalStaff: 12,
        totalServices: 8,
        todayAppointments: 24,
        totalPatients: 1245,
        recentActivities: [
          { id: 1, action: 'New staff added', user: 'Admin', time: '5 min ago' },
          { id: 2, action: 'Service updated', user: 'Admin', time: '1 hour ago' },
          { id: 3, action: 'Google Calendar connected', user: 'System', time: '2 hours ago' },
        ]
      });
    } finally {
      setLoading(false);
    }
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
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm opacity-90">Total Staff</p>
              <p className="text-3xl font-bold mt-2">{stats.totalStaff}</p>
            </div>
            <span className="text-3xl opacity-75">👥</span>
          </div>
          <Link to="/admin/staff" className="mt-4 inline-block text-sm hover:underline">
            Manage Staff →
          </Link>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm opacity-90">Services</p>
              <p className="text-3xl font-bold mt-2">{stats.totalServices}</p>
            </div>
            <span className="text-3xl opacity-75">🛠️</span>
          </div>
          <Link to="/admin/services" className="mt-4 inline-block text-sm hover:underline">
            Manage Services →
          </Link>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm opacity-90">Today's Appointments</p>
              <p className="text-3xl font-bold mt-2">{stats.todayAppointments}</p>
            </div>
            <span className="text-3xl opacity-75">📅</span>
          </div>
          <Link to="/staff/appointments" className="mt-4 inline-block text-sm hover:underline">
            View Schedule →
          </Link>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm opacity-90">Total Patients</p>
              <p className="text-3xl font-bold mt-2">{stats.totalPatients}</p>
            </div>
            <span className="text-3xl opacity-75">👤</span>
          </div>
          <Link to="/staff/patients" className="mt-4 inline-block text-sm hover:underline">
            View Patients →
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {stats.recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-500">by {activity.user}</p>
                </div>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/admin/staff/new"
              className="flex items-center p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100"
            >
              <span className="text-xl mr-3">➕</span>
              <span>Add New Staff</span>
            </Link>
            <Link
              to="/admin/services/new"
              className="flex items-center p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100"
            >
              <span className="text-xl mr-3">➕</span>
              <span>Add New Service</span>
            </Link>
            <Link
              to="/admin/integrations/calendar"
              className="flex items-center p-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100"
            >
              <span className="text-xl mr-3">🔗</span>
              <span>Connect Calendar</span>
            </Link>
            <Link
              to="/admin/settings/notifications"
              className="flex items-center p-3 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100"
            >
              <span className="text-xl mr-3">⚙️</span>
              <span>Notification Settings</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;