// src/admin/pages/StaffManagement.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStaffList, deleteStaff } from '../../services/admin.service';
import { toast } from 'react-toastify';

const StaffManagement = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await getStaffList();
      setStaff(response.data.staff || []);
    } catch (error) {
      console.error('Fetch staff error:', error);
      // Mock data
      setStaff([
        {
          id: 1,
          name: 'Dr. John Smith',
          role: 'doctor',
          specialization: 'Cardiology',
          email: 'john.smith@clinic.com',
          phone: '+1 234-567-8901',
          status: 'active',
          workingHours: '9:00 AM - 5:00 PM'
        },
        {
          id: 2,
          name: 'Dr. Sarah Johnson',
          role: 'doctor',
          specialization: 'Dermatology',
          email: 'sarah.johnson@clinic.com',
          phone: '+1 234-567-8902',
          status: 'active',
          workingHours: '10:00 AM - 6:00 PM'
        },
        {
          id: 3,
          name: 'Nurse Emily Brown',
          role: 'nurse',
          specialization: 'General',
          email: 'emily.brown@clinic.com',
          phone: '+1 234-567-8903',
          status: 'active',
          workingHours: '8:00 AM - 4:00 PM'
        },
        {
          id: 4,
          name: 'Receptionist Mike Wilson',
          role: 'receptionist',
          specialization: 'Front Desk',
          email: 'mike.wilson@clinic.com',
          phone: '+1 234-567-8904',
          status: 'inactive',
          workingHours: '9:00 AM - 5:00 PM'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this staff member?')) return;

    try {
      await deleteStaff(id);
      setStaff(staff.filter(s => s.id !== id));
      toast.success('Staff deleted successfully');
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete staff');
    }
  };

  const filteredStaff = staff.filter(s =>
    s.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.role?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (role) => {
    switch(role) {
      case 'doctor': return 'bg-blue-100 text-blue-800';
      case 'nurse': return 'bg-green-100 text-green-800';
      case 'receptionist': return 'bg-purple-100 text-purple-800';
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
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-1">Manage clinic staff members</p>
        </div>
        <Link
          to="/admin/staff/new"
          className="mt-4 md:mt-0 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          Add New Staff
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, role, specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <svg className="w-5 h-5 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Name</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Role</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Specialization</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Contact</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Working Hours</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left p-4 text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-500">
                    No staff members found
                  </td>
                </tr>
              ) : (
                filteredStaff.map((member) => (
                  <tr key={member.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4">
                      <div className="font-medium text-gray-900">{member.name}</div>
                      <div className="text-sm text-gray-500">{member.email}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(member.role)}`}>
                        {member.role}
                      </span>
                    </td>
                    <td className="p-4 text-gray-700">{member.specialization}</td>
                    <td className="p-4 text-gray-700">{member.phone}</td>
                    <td className="p-4 text-gray-700">{member.workingHours}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        member.status === 'active' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/staff/${member.id}/edit`}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(member.id)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffManagement;