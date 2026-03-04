// src/staff/pages/AppointmentDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getAppointmentById, updateAppointmentStatus, addAppointmentNote } from '../../services/staff.service';
import { toast } from 'react-toastify';

const AppointmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [patientDetails, setPatientDetails] = useState(null);

  useEffect(() => {
    fetchAppointmentDetails();
  }, [id]);

  const fetchAppointmentDetails = async () => {
    try {
      setLoading(true);
      const response = await getAppointmentById(id);
      const data = response.data.appointment;
      setAppointment(data);
      
      // Fetch patient details separately
      if (data.patientId) {
        // await getPatientById(data.patientId)
        setPatientDetails({
          id: data.patientId,
          name: data.patientName,
          phone: '***-***-5678',
          email: 'patient@example.com',
          age: 35,
          gender: 'Male',
          bloodGroup: 'O+',
          lastVisit: '2023-12-10'
        });
      }
    } catch (error) {
      console.error('Fetch appointment error:', error);
      toast.error('Failed to load appointment details');
      
      // Mock data for demo
      setAppointment({
        id: parseInt(id),
        patientName: 'John Doe',
        patientId: 'P001',
        service: 'General Checkup',
        serviceId: 101,
        date: '2024-01-15',
        time: '09:00 AM',
        duration: '30 min',
        status: 'confirmed',
        doctor: 'Dr. Smith',
        doctorId: 'D001',
        notes: 'Regular follow-up after annual physical. Patient reports feeling better.',
        createdAt: '2024-01-10T10:30:00',
        updatedAt: '2024-01-10T10:30:00'
      });
      
      setPatientDetails({
        id: 'P001',
        name: 'John Doe',
        phone: '***-***-5678',
        email: 'john.doe@example.com',
        age: 35,
        gender: 'Male',
        bloodGroup: 'O+',
        lastVisit: '2023-12-10',
        nextAppointment: '2024-01-15'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    try {
      await updateAppointmentStatus(id, newStatus);
      setAppointment(prev => ({ ...prev, status: newStatus }));
      toast.success(`Appointment marked as ${newStatus}`);
    } catch (error) {
      console.error('Status update error:', error);
      toast.error('Failed to update status');
      
      // Optimistic update for demo
      setAppointment(prev => ({ ...prev, status: newStatus }));
      toast.success(`Appointment marked as ${newStatus} (Demo)`);
    }
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    
    try {
      setAddingNote(true);
      await addAppointmentNote(id, noteText);
      
      setAppointment(prev => ({
        ...prev,
        notes: prev.notes + '\n' + new Date().toLocaleString() + ': ' + noteText
      }));
      
      setNoteText('');
      toast.success('Note added successfully');
    } catch (error) {
      console.error('Add note error:', error);
      toast.error('Failed to add note');
      
      // Optimistic update for demo
      setAppointment(prev => ({
        ...prev,
        notes: prev.notes + '\n' + new Date().toLocaleString() + ': ' + noteText + ' (Demo)'
      }));
      setNoteText('');
      toast.success('Note added (Demo)');
    } finally {
      setAddingNote(false);
    }
  };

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

  if (!appointment) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Appointment not found</h2>
        <p className="text-gray-600 mt-2">The appointment you're looking for doesn't exist.</p>
        <Link to="/staff/appointments" className="mt-4 inline-block text-blue-600 hover:text-blue-800">
          ← Back to Appointments
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Link to="/staff/appointments" className="text-gray-500 hover:text-gray-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Appointment #{appointment.id}
            </h1>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(appointment.status)}`}>
              {appointment.status}
            </span>
          </div>
          <p className="text-gray-600 mt-1">
            {appointment.date} at {appointment.time} • {appointment.duration}
          </p>
        </div>
        
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          {appointment.status === 'pending' && (
            <>
              <button
                onClick={() => handleStatusUpdate('confirmed')}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Confirm Appointment
              </button>
              <button
                onClick={() => handleStatusUpdate('cancelled')}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Cancel
              </button>
            </>
          )}
          
          {appointment.status === 'confirmed' && (
            <>
              <button
                onClick={() => handleStatusUpdate('completed')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Mark Completed
              </button>
              <button
                onClick={() => handleStatusUpdate('cancelled')}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Cancel
              </button>
            </>
          )}
          
          {appointment.status === 'completed' && (
            <Link
              to={`/staff/appointments/${appointment.id}/reschedule`}
              className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
            >
              Reschedule
            </Link>
          )}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Appointment & Patient Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appointment Details Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Appointment Details</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Service Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Service:</span>
                      <span className="text-sm font-medium text-gray-900">{appointment.service}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Doctor:</span>
                      <span className="text-sm font-medium text-gray-900">{appointment.doctor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Duration:</span>
                      <span className="text-sm font-medium text-gray-900">{appointment.duration}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Date & Time</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Date:</span>
                      <span className="text-sm font-medium text-gray-900">{appointment.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Time:</span>
                      <span className="text-sm font-medium text-gray-900">{appointment.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Booked On:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {new Date(appointment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Details Card */}
          {patientDetails && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">Patient Information</h2>
                  <Link 
                    to={`/staff/patients/${patientDetails.id}`}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    View Full Profile →
                  </Link>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-semibold text-blue-600">
                      {patientDetails.name.charAt(0)}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{patientDetails.name}</h3>
                    <p className="text-sm text-gray-600">Patient ID: {patientDetails.id}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="text-xs text-gray-500">Age/Gender</p>
                        <p className="text-sm font-medium text-gray-900">
                          {patientDetails.age} years, {patientDetails.gender}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Blood Group</p>
                        <p className="text-sm font-medium text-gray-900">{patientDetails.bloodGroup}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-sm font-medium text-gray-900">{patientDetails.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm font-medium text-gray-900">{patientDetails.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notes Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Clinical Notes</h2>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Add a note..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleAddNote}
                    disabled={!noteText.trim() || addingNote}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {addingNote ? 'Adding...' : 'Add Note'}
                  </button>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">Previous Notes</h3>
                {appointment.notes ? (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-800 whitespace-pre-line">{appointment.notes}</p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No notes available</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Actions & Timeline */}
        <div className="space-y-6">
          {/* Actions Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Actions</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <Link
                  to={`/staff/appointments/${appointment.id}/edit`}
                  className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Appointment
                </Link>
                
                <Link
                  to={`/staff/appointments/${appointment.id}/reschedule`}
                  className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Reschedule
                </Link>
                
                <Link
                  to={`/staff/messages/new?patient=${patientDetails?.id}`}
                  className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Send Message
                </Link>
              </div>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Timeline</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Appointment Created</p>
                    <p className="text-xs text-gray-500">
                      {new Date(appointment.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Status Updated to {appointment.status}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(appointment.updatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentDetail;