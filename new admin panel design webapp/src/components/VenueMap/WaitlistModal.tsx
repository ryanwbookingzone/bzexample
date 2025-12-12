import React, { useState } from 'react';
import { X, Users, Clock, Phone, Mail, Bell, Calendar, AlertCircle } from 'lucide-react';

interface WaitlistModalProps {
  venueType: 'tables' | 'bowling' | 'axe' | 'theater';
  onClose: () => void;
  onJoinWaitlist: (waitlistDetails: any) => void;
}

export default function WaitlistModal({ venueType, onClose, onJoinWaitlist }: WaitlistModalProps) {
  const [waitlistDetails, setWaitlistDetails] = useState({
    customerName: '',
    email: '',
    phone: '',
    partySize: 2,
    estimatedWaitTime: getEstimatedWaitTime(venueType),
    notes: '',
    notifyBySms: true,
    notifyByEmail: false
  });

  function getEstimatedWaitTime(type: string): number {
    // Return estimated wait time in minutes based on venue type
    switch (type) {
      case 'tables': return 30;
      case 'bowling':
        return 45;
      case 'axe':
        return 20;
      case 'theater':
        return 0; // No waitlist for theater
      default:
        return 30;
    }
  }

  const getVenueTypeLabel = (type: string): string => {
    switch (type) {
      case 'tables':
        return 'Restaurant Table';
      case 'bowling':
        return 'Bowling Lane';
      case 'axe':
        return 'Axe Throwing Bay';
      case 'theater':
        return 'Movie Theater';
      default:
        return 'Venue';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onJoinWaitlist({
      ...waitlistDetails,
      venueType,
      joinedAt: new Date().toISOString(),
      status: 'waiting'
    });
  };

  const isFormValid = waitlistDetails.customerName && 
                      waitlistDetails.phone && 
                      (waitlistDetails.notifyBySms || (waitlistDetails.notifyByEmail && waitlistDetails.email));

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg mx-4 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Join Waitlist: {getVenueTypeLabel(venueType)}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <Clock className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <h3 className="font-medium text-gray-800">Current Wait Time</h3>
                <p className="text-sm text-gray-600 mt-1">
                  The estimated wait time for {getVenueTypeLabel(venueType).toLowerCase()} is approximately 
                  <span className="font-semibold text-primary-600"> {waitlistDetails.estimatedWaitTime} minutes</span>.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  You'll receive a notification when your spot is ready.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
              <input
                type="text"
                className="input w-full"
                value={waitlistDetails.customerName}
                onChange={(e) => setWaitlistDetails(prev => ({ ...prev, customerName: e.target.value }))}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  className="input w-full"
                  value={waitlistDetails.phone}
                  onChange={(e) => setWaitlistDetails(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="(123) 456-7890"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  className="input w-full"
                  value={waitlistDetails.email}
                  onChange={(e) => setWaitlistDetails(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="email@example.com"
                  required={waitlistDetails.notifyByEmail}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Party Size</label>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setWaitlistDetails(prev => ({ 
                    ...prev, 
                    partySize: Math.max(1, prev.partySize - 1) 
                  }))}
                  className="p-2 border border-gray-300 rounded-l-lg hover:bg-gray-100"
                >
                  <span className="sr-only">Decrease</span>
                  <span className="w-4 h-4 flex items-center justify-center">−</span>
                </button>
                <input
                  type="number"
                  min="1"
                  max="20"
                  className="w-16 text-center border-y border-gray-300 py-2"
                  value={waitlistDetails.partySize}
                  onChange={(e) => setWaitlistDetails(prev => ({ 
                    ...prev, 
                    partySize: Math.max(1, parseInt(e.target.value) || 1) 
                  }))}
                />
                <button
                  type="button"
                  onClick={() => setWaitlistDetails(prev => ({ 
                    ...prev, 
                    partySize: Math.min(20, prev.partySize + 1) 
                  }))}
                  className="p-2 border border-gray-300 rounded-r-lg hover:bg-gray-100"
                >
                  <span className="sr-only">Increase</span>
                  <span className="w-4 h-4 flex items-center justify-center">+</span>
                </button>
                <span className="ml-2 text-sm text-gray-500">people</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests (Optional)</label>
              <textarea
                rows={2}
                className="input w-full resize-none"
                value={waitlistDetails.notes}
                onChange={(e) => setWaitlistDetails(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Any special requests or notes"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notification Preferences</label>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    id="notify-sms"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={waitlistDetails.notifyBySms}
                    onChange={(e) => setWaitlistDetails(prev => ({ ...prev, notifyBySms: e.target.checked }))}
                  />
                  <label htmlFor="notify-sms" className="ml-2 block text-sm text-gray-700">
                    Notify me by text message
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="notify-email"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={waitlistDetails.notifyByEmail}
                    onChange={(e) => setWaitlistDetails(prev => ({ ...prev, notifyByEmail: e.target.checked }))}
                  />
                  <label htmlFor="notify-email" className="ml-2 block text-sm text-gray-700">
                    Notify me by email
                  </label>
                </div>
              </div>
            </div>

            {!waitlistDetails.notifyBySms && !waitlistDetails.notifyByEmail && (
              <div className="bg-warning-50 border border-warning-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-warning-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-warning-700">
                  Please select at least one notification method so we can alert you when your spot is ready.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isFormValid}
              className="btn btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Bell className="w-4 h-4" />
              Join Waitlist
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}