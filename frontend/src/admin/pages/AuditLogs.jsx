// src/admin/pages/AuditLogs.jsx
import { useState, useEffect } from 'react';
import { getAuditLogs } from '../../services/admin.service';

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    action: 'all',
    user: 'all',
    date: ''
  });

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const response = await getAuditLogs();
      setLogs(response.data.logs || []);
    } catch (error) {
      console.error('Fetch logs error:', error);
      // Mock data
      setLogs([
        {
          id: 1,
          timestamp: '2024-01-15 09:30:25',
          user: 'admin@clinic.com',
          action: 'CREATE',
          resource: 'Staff',
          details: 'Added new staff: Dr. John Smith',
          ip: '192.168.1.100'
        },
        {
          id: 2,
          timestamp: '2024-01-15 10:15:42',
          user: 'admin@clinic.com',
          action: 'UPDATE',
          resource: 'Service',
          details: 'Updated service: General Checkup',
          ip: '192.168.1.100'
        },
        {
          id: 3,
          timestamp: '2024-01-15 11:05:18',
          user: 'doctor@clinic.com',
          action: 'VIEW',
          resource: 'Patient',
          details: 'Viewed patient record: John Doe',
          ip: '192.168.1.101'
        },
        {
          id: 4,
          timestamp: '2024-01-14 16:20:33',
          user: 'reception@clinic.com',
          action: 'CREATE',
          resource: 'Appointment',
          details: 'Created appointment for Jane Smith',
          ip: '192.168.1.102'
        },
        {
          id: 5,
          timestamp: '2024-01-14 14:45:12',
          user: 'admin@clinic.com',
          action: 'DELETE',
          resource: 'Staff',
          details: 'Deleted staff: Nurse Emily Brown',
          ip: '192.168.1.100'
        },
        {
          id: 6,
          timestamp: '2024-01-14 13:30:05',
          user: 'system',
          action: 'LOGIN',
          resource: 'Auth',
          details: 'Failed login attempt: invalid password',
          ip: '192.168.1.105'
        },
        {
          id: 7,
          timestamp: '2024-01-13 11:20:45',
          user: 'doctor@clinic.com',
          action: 'UPDATE',
          resource: 'Appointment',
          details: 'Updated appointment status to completed',
          ip: '192.168.1.101'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getActionBadgeColor = (action) => {
    switch(action) {
      case 'CREATE': return 'bg-green-100 text-green-800';
      case 'UPDATE': return 'bg-blue-100 text-blue-800';
      case 'DELETE': return 'bg-red-100 text-red-800';
      case 'VIEW': return 'bg-purple-100 text-purple-800';
      case 'LOGIN': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredLogs = logs.filter(log => {
    if (filters.action !== 'all' && log.action !== filters.action) return false;
    if (filters.user !== 'all' && log.user !== filters.user) return false;
    if (filters.date && !log.timestamp.startsWith(filters.date)) return false;
    return true;
  });

  const uniqueUsers = [...new Set(logs.map(log => log.user))];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Audit Logs
      </h1>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Action Type
            </label>
            <select
              value={filters.action}
              onChange={(e) => setFilters(prev => ({ ...prev, action: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">All Actions</option>
              <option value="CREATE">Create</option>
              <option value="UPDATE">Update</option>
              <option value="DELETE">Delete</option>
              <option value="VIEW">View</option>
              <option value="LOGIN">Login</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              User
            </label>
            <select
              value={filters.user}
              onChange={(e) => setFilters(prev => ({ ...prev, user: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">All Users</option>
              {uniqueUsers.map(user => (
                <option key={user} value={user}>{user}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters(prev => ({ ...prev, date: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setFilters({ action: 'all', user: 'all', date: '' })}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Timestamp</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">User</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Action</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Resource</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Details</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">IP Address</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    No audit logs found
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4 text-sm text-gray-900">{log.timestamp}</td>
                    <td className="p-4 text-sm text-gray-900">{log.user}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getActionBadgeColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-900">{log.resource}</td>
                    <td className="p-4 text-sm text-gray-600">{log.details}</td>
                    <td className="p-4 text-sm text-gray-600">{log.ip}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing {filteredLogs.length} of {logs.length} logs
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;