// src/staff/pages/StaffCalendar.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStaffAppointments } from '../../services/staff.service';

const StaffCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('month'); // day, week, month
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    fetchAppointments();
  }, [currentDate]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      
      const response = await getStaffAppointments({ 
        year, 
        month 
      });
      
      setAppointments(response.data.appointments || []);
    } catch (error) {
      console.error('Fetch appointments error:', error);
      
      // Mock appointments for demo
      const mockAppointments = [
        {
          id: 1,
          patientName: 'John Doe',
          service: 'General Checkup',
          date: '2024-01-15',
          time: '09:00 AM',
          duration: '30 min',
          status: 'confirmed',
          color: 'green'
        },
        {
          id: 2,
          patientName: 'Jane Smith',
          service: 'Dermatology',
          date: '2024-01-15',
          time: '10:30 AM',
          duration: '45 min',
          status: 'pending',
          color: 'yellow'
        },
        {
          id: 3,
          patientName: 'Robert Brown',
          service: 'Dental Cleaning',
          date: '2024-01-16',
          time: '02:00 PM',
          duration: '60 min',
          status: 'confirmed',
          color: 'green'
        },
        {
          id: 4,
          patientName: 'Sarah Johnson',
          service: 'Eye Checkup',
          date: '2024-01-17',
          time: '11:00 AM',
          duration: '30 min',
          status: 'confirmed',
          color: 'green'
        },
        {
          id: 5,
          patientName: 'Michael Chen',
          service: 'Physiotherapy',
          date: '2024-01-18',
          time: '03:30 PM',
          duration: '50 min',
          status: 'confirmed',
          color: 'green'
        },
        {
          id: 6,
          patientName: 'Emily Davis',
          service: 'General Checkup',
          date: '2024-01-20',
          time: '09:30 AM',
          duration: '30 min',
          status: 'confirmed',
          color: 'green'
        }
      ];
      
      setAppointments(mockAppointments);
    } finally {
      setLoading(false);
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const days = [];
    
    // Previous month days
    for (let i = 0; i < firstDayOfMonth; i++) {
      const prevDate = new Date(year, month, -i);
      days.unshift({
        date: prevDate,
        isCurrentMonth: false,
        appointments: []
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const currentDate = new Date(year, month, i);
      const dateStr = currentDate.toISOString().split('T')[0];
      
      const dayAppointments = appointments.filter(
        apt => apt.date === dateStr
      );
      
      days.push({
        date: currentDate,
        isCurrentMonth: true,
        appointments: dayAppointments
      });
    }
    
    // Next month days
    const totalDays = days.length;
    const remainingDays = 42 - totalDays; // 6 rows * 7 days = 42
    
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = new Date(year, month + 1, i);
      days.push({
        date: nextDate,
        isCurrentMonth: false,
        appointments: []
      });
    }
    
    return days;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return 'border-green-500 bg-green-50';
      case 'pending': return 'border-yellow-500 bg-yellow-50';
      case 'completed': return 'border-blue-500 bg-blue-50';
      case 'cancelled': return 'border-red-500 bg-red-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const changeMonth = (increment) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + increment, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600 mt-1">View and manage your schedule</p>
        </div>
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('day')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === 'day' ? 'bg-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === 'week' ? 'bg-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === 'month' ? 'bg-white shadow' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Month
            </button>
          </div>
          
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

      {/* Calendar Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <button
            onClick={() => changeMonth(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h2 className="text-xl font-semibold text-gray-900">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          
          <button
            onClick={() => changeMonth(1)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          <button
            onClick={goToToday}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
          >
            Today
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 mr-4">
            <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
            <span className="text-sm text-gray-600">Confirmed</span>
          </div>
          <div className="flex items-center gap-2 mr-4">
            <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span>
            <span className="text-sm text-gray-600">Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
            <span className="text-sm text-gray-600">Completed</span>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
          {weekDays.map((day) => (
            <div
              key={day}
              className="py-3 text-center text-sm font-medium text-gray-600"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {daysInMonth.map((day, index) => (
            <div
              key={index}
              className={`min-h-[120px] p-2 border-r border-b border-gray-200 ${
                !day.isCurrentMonth ? 'bg-gray-50' : ''
              }`}
            >
              <div className="flex justify-between items-start">
                <span
                  className={`text-sm font-medium ${
                    isToday(day.date)
                      ? 'bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center'
                      : day.isCurrentMonth
                      ? 'text-gray-900'
                      : 'text-gray-400'
                  }`}
                >
                  {day.date.getDate()}
                </span>
                
                {day.appointments.length > 0 && (
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {day.appointments.length}
                  </span>
                )}
              </div>
              
              <div className="mt-2 space-y-1">
                {day.appointments.slice(0, 3).map((apt) => (
                  <Link
                    key={apt.id}
                    to={`/staff/appointments/${apt.id}`}
                    className={`block text-xs p-1 rounded border-l-2 ${getStatusColor(apt.status)} hover:shadow transition-shadow`}
                  >
                    <div className="font-medium">{apt.time}</div>
                    <div className="truncate">{apt.patientName}</div>
                  </Link>
                ))}
                
                {day.appointments.length > 3 && (
                  <div className="text-xs text-gray-500 hover:text-blue-600 cursor-pointer">
                    +{day.appointments.length - 3} more
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Schedule for {formatDate(selectedDate)}
          </h2>
        </div>
        
        <div className="p-6">
          {appointments.filter(apt => apt.date === selectedDate.toISOString().split('T')[0]).length === 0 ? (
            <div className="text-center py-8">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-500">No appointments scheduled for this day</p>
              <Link
                to="/staff/appointments/new"
                className="mt-4 inline-block text-blue-600 hover:text-blue-800"
              >
                + Create Appointment
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments
                .filter(apt => apt.date === selectedDate.toISOString().split('T')[0])
                .map((apt) => (
                  <div key={apt.id} className="flex items-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-24 text-sm font-medium text-gray-900">
                      {apt.time}
                    </div>
                    <div className="flex-1 ml-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{apt.patientName}</h4>
                          <p className="text-sm text-gray-600">{apt.service}</p>
                        </div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                          apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                      <div className="mt-2 flex gap-2">
                        <Link
                          to={`/staff/appointments/${apt.id}`}
                          className="text-xs text-blue-600 hover:text-blue-800"
                        >
                          View Details
                        </Link>
                        <span className="text-xs text-gray-400">•</span>
                        <button className="text-xs text-yellow-600 hover:text-yellow-800">
                          Reschedule
                        </button>
                        <span className="text-xs text-gray-400">•</span>
                        <button className="text-xs text-red-600 hover:text-red-800">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffCalendar;