'use client';

import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ServiceConfigPage() {
  const [config, setConfig] = useState({
    bookingWindow: 90,
    cancellationPeriod: 24,
    defaultDuration: 60,
    maxConcurrentBookings: 10,
    autoConfirm: true,
    requireDeposit: false,
    depositPercent: 20,
    sendConfirmationEmail: true,
    sendReminderEmail: true,
    reminderHours: 24,
  });

  const handleChange = (key: string, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    toast.success('Configuration saved successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Service Configuration</h1>
        <p className="text-gray-600 mt-1">Configure service booking settings and policies</p>
      </div>

      <div className="max-w-4xl">
        {/* Booking Settings */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Booking Window (days)
              </label>
              <input
                type="number"
                value={config.bookingWindow}
                onChange={(e) => handleChange('bookingWindow', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-sm text-gray-500 mt-1">
                How far in advance customers can book services
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cancellation Period (hours)
              </label>
              <input
                type="number"
                value={config.cancellationPeriod}
                onChange={(e) => handleChange('cancellationPeriod', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-sm text-gray-500 mt-1">
                Minimum hours before booking start time for free cancellation
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Default Service Duration (minutes)
              </label>
              <input
                type="number"
                value={config.defaultDuration}
                onChange={(e) => handleChange('defaultDuration', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Concurrent Bookings
              </label>
              <input
                type="number"
                value={config.maxConcurrentBookings}
                onChange={(e) => handleChange('maxConcurrentBookings', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Payment Settings */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={config.requireDeposit}
                onChange={(e) => handleChange('requireDeposit', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="ml-2 text-sm font-medium text-gray-700">
                Require Deposit for Bookings
              </label>
            </div>

            {config.requireDeposit && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deposit Percentage
                </label>
                <input
                  type="number"
                  value={config.depositPercent}
                  onChange={(e) => handleChange('depositPercent', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Email Notifications */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Email Notifications</h2>
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={config.autoConfirm}
                onChange={(e) => handleChange('autoConfirm', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="ml-2 text-sm font-medium text-gray-700">
                Auto-Confirm Bookings
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                checked={config.sendConfirmationEmail}
                onChange={(e) => handleChange('sendConfirmationEmail', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="ml-2 text-sm font-medium text-gray-700">
                Send Confirmation Emails
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                checked={config.sendReminderEmail}
                onChange={(e) => handleChange('sendReminderEmail', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="ml-2 text-sm font-medium text-gray-700">
                Send Reminder Emails
              </label>
            </div>

            {config.sendReminderEmail && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Send Reminder (hours before)
                </label>
                <input
                  type="number"
                  value={config.reminderHours}
                  onChange={(e) => handleChange('reminderHours', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-medium flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Configuration
        </button>
      </div>
    </div>
  );
}
