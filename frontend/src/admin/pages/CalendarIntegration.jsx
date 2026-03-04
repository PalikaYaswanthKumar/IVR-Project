// src/admin/pages/CalendarIntegration.jsx
import { useState, useEffect } from 'react';
import { 
  getGoogleAuthUrl, 
  connectGoogleCalendar, 
  disconnectGoogleCalendar,
  getIntegrationStatus 
} from '../../services/admin.service';
import { toast } from 'react-toastify';

const CalendarIntegration = () => {
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [calendarInfo, setCalendarInfo] = useState(null);

  useEffect(() => {
    checkIntegrationStatus();
    
    // Check for OAuth callback
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    if (code) {
      handleGoogleCallback(code);
    }
  }, []);

  const checkIntegrationStatus = async () => {
    try {
      const response = await getIntegrationStatus();
      setConnected(response.data.connected);
      setCalendarInfo(response.data.calendar);
    } catch (error) {
      console.error('Check status error:', error);
      // Mock status
      setConnected(false);
    }
  };

  const handleGoogleConnect = async () => {
    try {
      setLoading(true);
      const response = await getGoogleAuthUrl();
      window.location.href = response.data.authUrl;
    } catch (error) {
      console.error('Google connect error:', error);
      toast.error('Failed to connect Google Calendar');
      setLoading(false);
    }
  };

  const handleGoogleCallback = async (code) => {
    try {
      setLoading(true);
      await connectGoogleCalendar(code);
      setConnected(true);
      toast.success('Google Calendar connected successfully');
      
      // Remove code from URL
      window.history.replaceState({}, document.title, '/admin/integrations/calendar');
    } catch (error) {
      console.error('Callback error:', error);
      toast.error('Failed to connect Google Calendar');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    if (!window.confirm('Are you sure you want to disconnect Google Calendar?')) return;

    try {
      setLoading(true);
      await disconnectGoogleCalendar();
      setConnected(false);
      setCalendarInfo(null);
      toast.success('Google Calendar disconnected');
    } catch (error) {
      console.error('Disconnect error:', error);
      toast.error('Failed to disconnect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Calendar Integration
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Google Calendar */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8h-2.465v2.5h2.465v2h-2.465V15h-2v-4.5h-2.53V15h-2v-4.5H6.106v-2h2.894V6h2v2.5h2.53V6h2v2.5h2.364v2z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Google Calendar</h2>
              <p className="text-sm text-gray-600">Sync appointments with Google Calendar</p>
            </div>
          </div>

          {connected ? (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-green-700 mb-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">Connected</span>
                </div>
                {calendarInfo && (
                  <p className="text-sm text-gray-600">
                    Calendar: {calendarInfo.name}<br />
                    Email: {calendarInfo.email}
                  </p>
                )}
              </div>

              <button
                onClick={handleDisconnect}
                disabled={loading}
                className="w-full px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 disabled:opacity-50"
              >
                Disconnect Google Calendar
              </button>
            </div>
          ) : (
            <button
              onClick={handleGoogleConnect}
              disabled={loading}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
              </svg>
              {loading ? 'Connecting...' : 'Connect Google Calendar'}
            </button>
          )}
        </div>

        {/* Outlook Calendar */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 10.5V6c0-.5-.3-1-.8-1.2l-4-1.5c-.2-.1-.4-.1-.6-.1s-.4 0-.6.1l-4 1.5c-.4.2-.8.7-.8 1.2v4.5L5 8.5c-.5-.2-1-.2-1.5.1S3 9.3 3 9.8v4.5c0 .5.3 1 .8 1.2l4.5 1.5c.2.1.4.1.6.1.3 0 .6-.1.9-.2L12 15.5v4.5c0 .5.3 1 .8 1.2l4 1.5c.2.1.4.1.6.1s.4 0 .6-.1l4-1.5c.5-.2.8-.7.8-1.2v-9c0-.5-.3-1-.8-1.2zM14 5l3-1 3 1v2l-3-1-3 1V5zm0 5l3-1 3 1v2l-3-1-3 1v-2zm0 5l3-1 3 1v2l-3-1-3 1v-2z"/>
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Outlook Calendar</h2>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>

          <button
            disabled
            className="w-full px-4 py-2 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>

        {/* Settings */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Sync Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Auto-sync appointments</p>
                <p className="text-sm text-gray-600">Automatically sync new appointments to calendar</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Sync past appointments</p>
                <p className="text-sm text-gray-600">Sync appointments from last 30 days</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Reminder sync</p>
                <p className="text-sm text-gray-600">Sync reminders to calendar</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarIntegration;