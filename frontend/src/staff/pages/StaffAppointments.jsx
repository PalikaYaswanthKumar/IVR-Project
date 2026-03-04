// src/staff/pages/StaffAppointments.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStaffAppointments, updateAppointmentStatus } from '../../services/staff.service';
import { toast } from 'react-toastify';

const StaffAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchAppointments();
  }, [filter]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      
      let params = {};
      
      switch(filter) {
        case 'today':
          params.date = new Date().toISOString().split('T')[0];
          break;
        case 'upcoming':
          params.start_date = new Date().toISOString().split('T')[0];
          params.status = 'confirmed,pending';
          break;
        case 'completed':
          params.status = 'completed';
          break;
        case 'cancelled':
          params.status = 'cancelled';
          break;
        default:
          break;
      }
      
      const response = await getStaffAppointments(params);
      setAppointments(response.data.appointments || []);
      
    } catch (error) {
      console.error('Fetch appointments error:', error);
      toast.error('Failed to load appointments');
      
      // Mock data for demo
      setAppointments([
        {
          id: 1,
          patientName: 'John Doe',
          patientId: 'P001',
          service: 'General Checkup',
          date: '2024-01-15',
          time: '09:00 AM',
          duration: '30 min',
          status: 'confirmed',
          doctor: 'Dr. Smith',
          notes: 'Regular follow-up'
        },
        {
          id: 2,
          patientName: 'Jane Smith',
          patientId: 'P002',
          service: 'Dermatology Consultation',
          date: '2024-01-15',
          time: '10:30 AM',
          duration: '45 min',
          status: 'pending',
          doctor: 'Dr. Johnson',
          notes: 'Skin allergy check'
        },
        {
          id: 3,
          patientName: 'Robert Brown',
          patientId: 'P003',
          service: 'Dental Cleaning',
          date: '2024-01-16',
          time: '02:00 PM',
          duration: '60 min',
          status: 'confirmed',
          doctor: 'Dr. Wilson',
          notes: ''
        },
        {
          id: 4,
          patientName: 'Sarah Johnson',
          patientId: 'P004',
          service: 'Eye Checkup',
          date: '2024-01-14',
          time: '11:00 AM',
          duration: '30 min',
          status: 'completed',
          doctor: 'Dr. Davis',
          notes: 'Prescription updated'
        },
        {
          id: 5,
          patientName: 'Michael Chen',
          patientId: 'P005',
          service: 'Physiotherapy',
          date: '2024-01-17',
          time: '03:30 PM',
          duration: '50 min',
          status: 'confirmed',
          doctor: 'Dr. Taylor',
          notes: 'Post-surgery rehab'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      await updateAppointmentStatus(appointmentId, newStatus);
      
      // Update local state
      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId 
            ? { ...apt, status: newStatus }
            : apt
        )
      );
      
      toast.success(`Appointment ${newStatus}`);
    } catch (error) {
      console.error('Status update error:', error);
      toast.error('Failed to update status');
      
      // Optimistic update for demo
      setAppointments(prev => 
        prev.map(apt => 
          apt.id === appointmentId 
            ? { ...apt, status: newStatus }
            : apt
        )
      );
      toast.success(`Appointment ${newStatus} (Demo)`);
    }
  };

  // Filter appointments
  const filteredAppointments = appointments.filter(apt => {
    // Search filter
    const matchesSearch = 
      apt.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.service?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.id?.toString().includes(searchTerm);
    
    // Status filter
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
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
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage and track all appointments</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Link 
            to="/staff/appointments/new" 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            New Appointment
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('today')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filter === 'today'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filter === 'upcoming'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filter === 'completed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filter === 'cancelled'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Cancelled
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
          </div>

          {/* Search and Status Filter */}
          <div className="flex flex-1 gap-2">
            <div className="flex-1 relative">
              <svg className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by patient, service, ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-gray-600">ID</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Patient</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Service</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Date & Time</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Duration</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-500">
                    No appointments found
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4 text-sm font-medium text-gray-900">#{apt.id}</td>
                    <td className="p-4">
                      <div>
                        <div className="font-medium text-gray-900">{apt.patientName}</div>
                        <div className="text-xs text-gray-500">ID: {apt.patientId}</div>
                      </div>
                    </td>
                    <td className="p-4 text-gray-700">{apt.service}</td>
                    <td className="p-4">
                      <div className="text-sm">
                        <div className="font-medium">{apt.date}</div>
                        <div className="text-gray-500">{apt.time}</div>
                      </div>
                    </td>
                    <td className="p-4 text-gray-700">{apt.duration}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(apt.status)}`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Link 
                          to={`/staff/appointments/${apt.id}`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View
                        </Link>
                        
                        {apt.status === 'pending' && (
                          <button
                            onClick={() => handleStatusUpdate(apt.id, 'confirmed')}
                            className="text-green-600 hover:text-green-800 text-sm font-medium"
                          >
                            Confirm
                          </button>
                        )}
                        
                        {(apt.status === 'confirmed' || apt.status === 'pending') && (
                          <>
                            <button
                              onClick={() => handleStatusUpdate(apt.id, 'cancelled')}
                              className="text-red-600 hover:text-red-800 text-sm font-medium"
                            >
                              Cancel
                            </button>
                            <Link
                              to={`/staff/appointments/${apt.id}/reschedule`}
                              className="text-yellow-600 hover:text-yellow-800 text-sm font-medium"
                            >
                              Reschedule
                            </Link>
                          </>
                        )}
                        
                        {apt.status === 'confirmed' && (
                          <button
                            onClick={() => handleStatusUpdate(apt.id, 'completed')}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Complete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Showing {filteredAppointments.length} of {appointments.length} appointments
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

export default StaffAppointments;