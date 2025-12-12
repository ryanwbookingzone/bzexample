'use client';

import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState({
    // Email Notifications
    emailNewBooking: true,
    emailCancellation: true,
    emailPaymentReceived: true,
    emailDailyReport: false,
    emailWeeklyReport: true,
    
    // Push Notifications
    pushNewBooking: true,
    pushCancellation: true,
    pushPaymentIssues: true,
    pushSystemAlerts: true,
    
    // SMS Notifications
    smsBookingConfirmation: false,
    smsBookingReminder: false,
    smsPaymentReminder: false,
  });

  const handleChange = (key: string, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    toast.success('Notification settings saved successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Notification Settings</h1>
        <p className="text-gray-600 mt-1">Configure email, push, and SMS notifications</p>
      </div>

      <div className="max-w-4xl">
        {/* Email Notifications */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Email Notifications</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">New Booking</p>
                <p className="text-sm text-gray-600">Receive email when new booking is made</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailNewBooking}
                onChange={(e) => handleChange('emailNewBooking', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Cancellation</p>
                <p className="text-sm text-gray-600">Receive email when booking is cancelled</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailCancellation}
                onChange={(e) => handleChange('emailCancellation', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Payment Received</p>
                <p className="text-sm text-gray-600">Receive email when payment is received</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailPaymentReceived}
                onChange={(e) => handleChange('emailPaymentReceived', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Daily Report</p>
                <p className="text-sm text-gray-600">Receive daily summary report</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailDailyReport}
                onChange={(e) => handleChange('emailDailyReport', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Weekly Report</p>
                <p className="text-sm text-gray-600">Receive weekly summary report</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.emailWeeklyReport}
                onChange={(e) => handleChange('emailWeeklyReport', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Push Notifications */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Push Notifications</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">New Booking</p>
                <p className="text-sm text-gray-600">Push notification for new bookings</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.pushNewBooking}
                onChange={(e) => handleChange('pushNewBooking', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Cancellation</p>
                <p className="text-sm text-gray-600">Push notification for cancellations</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.pushCancellation}
                onChange={(e) => handleChange('pushCancellation', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Payment Issues</p>
                <p className="text-sm text-gray-600">Alert for failed payments</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.pushPaymentIssues}
                onChange={(e) => handleChange('pushPaymentIssues', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">System Alerts</p>
                <p className="text-sm text-gray-600">Critical system notifications</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.pushSystemAlerts}
                onChange={(e) => handleChange('pushSystemAlerts', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* SMS Notifications */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">SMS Notifications</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Booking Confirmation</p>
                <p className="text-sm text-gray-600">Send SMS confirmation to customers</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.smsBookingConfirmation}
                onChange={(e) => handleChange('smsBookingConfirmation', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Booking Reminder</p>
                <p className="text-sm text-gray-600">Send SMS reminder before booking</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.smsBookingReminder}
                onChange={(e) => handleChange('smsBookingReminder', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Payment Reminder</p>
                <p className="text-sm text-gray-600">Send SMS for pending payments</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.smsPaymentReminder}
                onChange={(e) => handleChange('smsPaymentReminder', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 font-medium flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Notification Settings
        </button>
      </div>
    </div>
  );
}
