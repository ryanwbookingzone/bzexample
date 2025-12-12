'use client';

import { useState } from 'react';
import { SmartUpsellWidget } from '@/components/bookings/SmartUpsellWidget';
import { Calendar, Users, Clock, DollarSign, CheckCircle } from 'lucide-react';

interface ItineraryActivity {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  location: string;
  price: number;
  icon: string;
}

export default function NewMultiBookingPage() {
  const [step, setStep] = useState(1);
  const [itinerary, setItinerary] = useState<ItineraryActivity[]>([
    {
      id: 'BK-001',
      name: 'Bowling',
      startTime: '2:00 PM',
      endTime: '4:00 PM',
      location: 'Lane 5',
      price: 60.00,
      icon: '🎳',
    },
  ]);

  const [formData, setFormData] = useState({
    partySize: 4,
    date: '2025-02-01',
    customerName: 'John Smith',
    phone: '555-0123',
    email: 'john@example.com',
  });

  const handleAddActivity = (activityId: string) => {
    // TODO: Add activity to itinerary
    console.log('Adding activity:', activityId);
  };

  const totalPrice = itinerary.reduce((sum, activity) => sum + activity.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Create Your Perfect Day
        </h1>
        <p className="text-gray-600">
          Build a custom multi-activity itinerary with smart recommendations
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Itinerary Builder */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Itinerary */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Itinerary</h2>
            
            <div className="space-y-4">
              {itinerary.map((activity, index) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 bg-green-50 rounded-lg border-2 border-green-500"
                >
                  {/* Timeline marker */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-2xl">
                      {activity.icon}
                    </div>
                    <div className="mt-2 text-xs text-gray-600 text-center">
                      {activity.startTime}
                    </div>
                  </div>

                  {/* Activity details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{activity.name}</h3>
                        <p className="text-sm text-gray-600">📍 {activity.location}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">${activity.price}</p>
                        <p className="text-xs text-gray-600">{formData.partySize} people</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>⏱️ {activity.endTime}</span>
                      <span className="px-2 py-1 bg-green-200 text-green-800 rounded text-xs font-medium">
                        Confirmed
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Upsell Widget */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <SmartUpsellWidget
              currentBooking={{
                activityName: itinerary[itinerary.length - 1].name,
                endTime: itinerary[itinerary.length - 1].endTime,
                partySize: formData.partySize,
              }}
              onAddActivity={handleAddActivity}
            />
          </div>
        </div>

        {/* Right: Summary & Checkout */}
        <div className="space-y-6">
          {/* Booking Details */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-gray-700">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium">Saturday, February 1, 2025</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <Users className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Party Size</p>
                  <p className="font-medium">{formData.partySize} people</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <Clock className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-medium">
                    {itinerary[0].startTime} - {itinerary[itinerary.length - 1].endTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Activities List */}
            <div className="border-t border-gray-200 pt-4 mb-4">
              <h3 className="font-semibold text-gray-900 mb-3">Activities ({itinerary.length})</h3>
              <div className="space-y-2">
                {itinerary.map((activity) => (
                  <div key={activity.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">
                      {activity.icon} {activity.name}
                    </span>
                    <span className="font-medium">${activity.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="border-t border-gray-200 pt-4 mb-6 space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax (8.5%)</span>
                <span>${(totalPrice * 0.085).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t">
                <span>Total</span>
                <span>${(totalPrice * 1.085).toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Continue to Payment
              </button>
              <button className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400">
                Save & Continue Later
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <span>🔒</span>
                  <span>Secure</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>✓</span>
                  <span>Free Cancellation</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>💰</span>
                  <span>Best Price</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

