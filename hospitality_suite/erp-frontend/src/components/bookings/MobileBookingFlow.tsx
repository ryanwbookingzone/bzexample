'use client';

import { useState } from 'react';
import { Calendar, Users, Clock, CreditCard, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';

interface BookingStep {
  id: number;
  title: string;
  completed: boolean;
}

export function MobileBookingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    activity: '',
    date: '',
    time: '',
    partySize: 2,
    customerName: '',
    phone: '',
    email: '',
  });

  const steps: BookingStep[] = [
    { id: 1, title: 'Activity', completed: currentStep > 1 },
    { id: 2, title: 'Date & Time', completed: currentStep > 2 },
    { id: 3, title: 'Party Size', completed: currentStep > 3 },
    { id: 4, title: 'Contact Info', completed: currentStep > 4 },
    { id: 5, title: 'Payment', completed: currentStep > 5 },
  ];

  const activities = [
    { id: 'bowling', name: 'Bowling', icon: '🎳', price: 25 },
    { id: 'arcade', name: 'Arcade', icon: '🎮', price: 20 },
    { id: 'laser-tag', name: 'Laser Tag', icon: '🎯', price: 30 },
    { id: 'dinner', name: 'Dinner', icon: '🍕', price: 35 },
    { id: 'vr', name: 'VR Experience', icon: '🥽', price: 40 },
    { id: 'cinema', name: 'Cinema', icon: '🎬', price: 15 },
  ];

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    alert('Booking confirmed! Confirmation sent to ' + bookingData.email);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Progress Bar */}
      <div className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                ${step.completed ? 'bg-green-500 text-white' : 
                  step.id === currentStep ? 'bg-indigo-600 text-white' : 
                  'bg-gray-200 text-gray-600'}
              `}>
                {step.completed ? '✓' : step.id}
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step.completed ? 'bg-green-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-sm font-medium text-gray-700">
          {steps[currentStep - 1].title}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Step 1: Activity Selection */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Activity</h2>
            {activities.map(activity => (
              <button
                key={activity.id}
                onClick={() => {
                  setBookingData({ ...bookingData, activity: activity.name });
                  setTimeout(handleNext, 300);
                }}
                className={`
                  w-full p-6 rounded-xl border-2 transition-all text-left
                  ${bookingData.activity === activity.name 
                    ? 'border-indigo-600 bg-indigo-50' 
                    : 'border-gray-200 bg-white hover:border-indigo-300'}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{activity.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{activity.name}</h3>
                      <p className="text-sm text-gray-600">${activity.price}/person</p>
                    </div>
                  </div>
                  <ChevronRight className="w-6 h-6 text-gray-400" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Date & Time */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Select Date & Time</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                Date
              </label>
              <input
                type="date"
                value={bookingData.date}
                onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-2" />
                Time
              </label>
              <select
                value={bookingData.time}
                onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-lg"
              >
                <option value="">Select time...</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="12:00">12:00 PM</option>
                <option value="13:00">1:00 PM</option>
                <option value="14:00">2:00 PM</option>
                <option value="15:00">3:00 PM</option>
                <option value="16:00">4:00 PM</option>
                <option value="17:00">5:00 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="20:00">8:00 PM</option>
              </select>
            </div>

            {bookingData.date && bookingData.time && (
              <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-800 font-medium">
                  ✓ {bookingData.activity} on {new Date(bookingData.date).toLocaleDateString()} at {bookingData.time}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Party Size */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Party Size</h2>
            
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => setBookingData({ ...bookingData, partySize: Math.max(1, bookingData.partySize - 1) })}
                className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl font-bold hover:bg-gray-300"
              >
                −
              </button>
              <div className="text-center">
                <p className="text-6xl font-bold text-indigo-600">{bookingData.partySize}</p>
                <p className="text-sm text-gray-600 mt-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  {bookingData.partySize === 1 ? 'person' : 'people'}
                </p>
              </div>
              <button
                onClick={() => setBookingData({ ...bookingData, partySize: Math.min(20, bookingData.partySize + 1) })}
                className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold text-white hover:bg-indigo-700"
              >
                +
              </button>
            </div>

            <div className="p-6 bg-indigo-50 rounded-xl">
              <p className="text-center text-lg font-semibold text-indigo-900">
                Total: ${(activities.find(a => a.name === bookingData.activity)?.price || 0) * bookingData.partySize}
              </p>
              <p className="text-center text-sm text-indigo-600 mt-1">
                ${activities.find(a => a.name === bookingData.activity)?.price}/person × {bookingData.partySize}
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Contact Info */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Contact Information</h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={bookingData.customerName}
                onChange={(e) => setBookingData({ ...bookingData, customerName: e.target.value })}
                placeholder="John Smith"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={bookingData.phone}
                onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                placeholder="555-0123"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={bookingData.email}
                onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                placeholder="john@example.com"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-lg"
              />
            </div>
          </div>
        )}

        {/* Step 5: Payment */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Payment</h2>
            
            {/* Booking Summary */}
            <div className="p-6 bg-gray-100 rounded-xl space-y-3">
              <h3 className="font-semibold text-gray-900">Booking Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Activity:</span>
                  <span className="font-medium">{bookingData.activity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">{new Date(bookingData.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{bookingData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Party Size:</span>
                  <span className="font-medium">{bookingData.partySize} people</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-300">
                  <span className="font-semibold text-gray-900">Total:</span>
                  <span className="text-xl font-bold text-indigo-600">
                    ${(activities.find(a => a.name === bookingData.activity)?.price || 0) * bookingData.partySize}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-indigo-600 flex items-center justify-between">
                <span className="font-medium text-gray-900">💳 Credit/Debit Card</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-indigo-600 flex items-center justify-between">
                <span className="font-medium text-gray-900">📱 Apple Pay</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-indigo-600 flex items-center justify-between">
                <span className="font-medium text-gray-900">🎴 Game Card</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-indigo-600 flex items-center justify-between">
                <span className="font-medium text-gray-900">💵 Pay at Venue</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="bg-white border-t border-gray-200 p-6 sticky bottom-0">
        <div className="flex gap-4">
          {currentStep > 1 && (
            <button
              onClick={handleBack}
              className="flex-1 py-4 bg-gray-200 text-gray-900 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-300"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
          )}
          {currentStep < 5 ? (
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !bookingData.activity) ||
                (currentStep === 2 && (!bookingData.date || !bookingData.time)) ||
                (currentStep === 4 && (!bookingData.customerName || !bookingData.phone || !bookingData.email))
              }
              className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleComplete}
              className="flex-1 py-4 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700"
            >
              <CheckCircle className="w-5 h-5" />
              Confirm Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

