// src/admin/pages/NotificationSettings.jsx
import { useState, useEffect } from 'react';
import { getNotificationSettings, updateNotificationSettings, testNotification } from '../../services/admin.service';
import { toast } from 'react-toastify';

const NotificationSettings = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    sms: {
      enabled: true,
      templates: {
        confirmation: 'Your appointment is confirmed for {date} at {time}',
        reminder: 'Reminder: You have an appointment tomorrow at {time}',
        cancellation: 'Your appointment has been cancelled'
      },
      reminderTiming: 24 // hours before
    },
    email: {
      enabled: true,
      templates: {
        confirmation: 'Appointment Confirmation',
        reminder: 'Appointment Reminder',
        cancellation: 'Appointment Cancelled'
      },
      reminderTiming: 48 // hours before
    },
    whatsapp: {
      enabled: false,
      templates: {},
      reminderTiming: 24
    }
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await getNotificationSettings();
      setSettings(response.data.settings);
    } catch (error) {
      console.error('Fetch settings error:', error);
      // Keep mock data
    }
  };

  const handleToggle = (channel) => {
    setSettings(prev => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        enabled: !prev[channel].enabled
      }
    }));
  };

  const handleTemplateChange = (channel, type, value) => {
    setSettings(prev => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        templates: {
          ...prev[channel].templates,
          [type]: value
        }
      }
    }));
  };

  const handleTimingChange = (channel, value) => {
    setSettings(prev => ({
      ...prev,
      [channel]: {
        ...prev[channel],
        reminderTiming: parseInt(value)
      }
    }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      await updateNotificationSettings(settings);
      toast.success('Notification settings updated');
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  const handleTest = async (channel) => {
    try {
      await testNotification(channel, 'admin@clinic.com');
      toast.success(`Test ${channel} sent successfully`);
    } catch (error) {
      console.error('Test error:', error);
      toast.error(`Failed to send test ${channel}`);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Notification Settings
      </h1>

      <div className="space-y-6">
        {/* SMS Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">SMS Notifications</h2>
              <p className="text-sm text-gray-600">Configure SMS templates and reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={settings.sms.enabled}
                onChange={() => handleToggle('sms')}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {settings.sms.enabled && (
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmation Template
                </label>
                <textarea
                  value={settings.sms.templates.confirmation}
                  onChange={(e) => handleTemplateChange('sms', 'confirmation', e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Variables: {'{date}'}, {'{time}'}, {'{patient_name}'}, {'{doctor_name}'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reminder Template
                </label>
                <textarea
                  value={settings.sms.templates.reminder}
                  onChange={(e) => handleTemplateChange('sms', 'reminder', e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cancellation Template
                </label>
                <textarea
                  value={settings.sms.templates.cancellation}
                  onChange={(e) => handleTemplateChange('sms', 'cancellation', e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reminder Timing (hours before)
                  </label>
                  <input
                    type="number"
                    value={settings.sms.reminderTiming}
                    onChange={(e) => handleTimingChange('sms', e.target.value)}
                    min="1"
                    max="72"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => handleTest('sms')}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Send Test SMS
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Email Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Email Notifications</h2>
              <p className="text-sm text-gray-600">Configure email templates and reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={settings.email.enabled}
                onChange={() => handleToggle('email')}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {settings.email.enabled && (
            <div className="space-y-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmation Subject
                </label>
                <input
                  type="text"
                  value={settings.email.templates.confirmation}
                  onChange={(e) => handleTemplateChange('email', 'confirmation', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reminder Subject
                </label>
                <input
                  type="text"
                  value={settings.email.templates.reminder}
                  onChange={(e) => handleTemplateChange('email', 'reminder', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cancellation Subject
                </label>
                <input
                  type="text"
                  value={settings.email.templates.cancellation}
                  onChange={(e) => handleTemplateChange('email', 'cancellation', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reminder Timing (hours before)
                  </label>
                  <input
                    type="number"
                    value={settings.email.reminderTiming}
                    onChange={(e) => handleTimingChange('email', e.target.value)}
                    min="1"
                    max="168"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => handleTest('email')}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Send Test Email
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* WhatsApp Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">WhatsApp Notifications</h2>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                disabled
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-gray-200 rounded-full peer-disabled:opacity-50"></div>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;