'use client';

import { useState } from 'react';
import { User, Calendar, ShoppingCart, DollarSign, Users, FileText } from 'lucide-react';
import type { BookingData } from './BookingWizard';

export function Step5Review({
  data,
  onUpdate,
}: {
  data: BookingData;
  onUpdate: (updates: Partial<BookingData>) => void;
}) {
  const [guestCount, setGuestCount] = useState(data.guestCount || 1);
  const [specialRequests, setSpecialRequests] = useState(data.specialRequests || '');

  const handleGuestCountChange = (count: number) => {
    setGuestCount(count);
    onUpdate({ guestCount: count });
  };

  const handleSpecialRequestsChange = (requests: string) => {
    setSpecialRequests(requests);
    onUpdate({ specialRequests: requests });
  };

  // Calculate totals
  const calculateActivitiesTotal = () => {
    return data.activities.reduce((sum, activity) => {
      let cost = 0;
      if (activity.priceType === 'per_person') {
        cost = activity.basePrice * activity.quantity * guestCount;
      } else if (activity.priceType === 'per_hour') {
        cost = activity.basePrice * activity.quantity;
      } else {
        cost = activity.basePrice * activity.quantity;
      }
      return sum + cost;
    }, 0);
  };

  const calculateAddonsTotal = () => {
    return data.addons.reduce((sum, addon) => sum + (addon.price * addon.quantity), 0);
  };

  const subtotal = calculateActivitiesTotal() + calculateAddonsTotal();
  const tax = subtotal * 0.08; // 8% tax
  const serviceFee = subtotal * 0.035; // 3.5% service fee
  const total = subtotal + tax + serviceFee;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Confirm</h2>
        <p className="text-gray-600">Please review your booking details</p>
      </div>

      {/* Customer Info */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <User className="h-5 w-5 text-purple-600" />
          Customer Information
        </h3>
        {data.customer && (
          <div className="space-y-1 text-sm">
            <p><span className="font-medium">Name:</span> {data.customer.name}</p>
            <p><span className="font-medium">Email:</span> {data.customer.email}</p>
            <p><span className="font-medium">Phone:</span> {data.customer.phone}</p>
          </div>
        )}
      </div>

      {/* Date & Time */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-purple-600" />
          Date & Time
        </h3>
        <div className="space-y-1 text-sm">
          <p>
            <span className="font-medium">Date:</span>{' '}
            {new Date(data.datetime.date + 'T00:00').toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <p><span className="font-medium">Time:</span> {data.datetime.startTime}</p>
          {data.datetime.resource && (
            <p><span className="font-medium">Resource:</span> {data.datetime.resource.name}</p>
          )}
        </div>
      </div>

      {/* Activities */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-purple-600" />
          Activities ({data.activities.length})
        </h3>
        <div className="space-y-2">
          {data.activities.map((activity) => {
            let activityCost = 0;
            if (activity.priceType === 'per_person') {
              activityCost = activity.basePrice * activity.quantity * guestCount;
            } else if (activity.priceType === 'per_hour') {
              activityCost = activity.basePrice * activity.quantity;
            } else {
              activityCost = activity.basePrice * activity.quantity;
            }

            return (
              <div key={activity.id} className="flex justify-between text-sm">
                <span className="text-gray-700">
                  {activity.name}
                  {activity.priceType === 'per_person' && ` (${guestCount} guests)`}
                </span>
                <span className="font-medium text-gray-900">${activityCost.toFixed(2)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add-ons */}
      {data.addons.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-purple-600" />
            Add-ons ({data.addons.length})
          </h3>
          <div className="space-y-2">
            {data.addons.map((addon) => (
              <div key={addon.id} className="flex justify-between text-sm">
                <span className="text-gray-700">{addon.name} × {addon.quantity}</span>
                <span className="font-medium text-gray-900">${(addon.price * addon.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Guest Count */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Users className="h-5 w-5 text-purple-600" />
          Number of Guests
        </h3>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleGuestCountChange(Math.max(1, guestCount - 1))}
            className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
          >
            -
          </button>
          <input
            type="number"
            value={guestCount}
            onChange={(e) => handleGuestCountChange(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 px-4 py-2 text-center border border-gray-300 rounded-lg text-lg font-semibold"
            min="1"
          />
          <button
            onClick={() => handleGuestCountChange(guestCount + 1)}
            className="w-10 h-10 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center font-bold"
          >
            +
          </button>
          <span className="text-sm text-gray-600">guests</span>
        </div>
      </div>

      {/* Special Requests */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <FileText className="h-5 w-5 text-purple-600" />
          Special Requests (Optional)
        </h3>
        <textarea
          value={specialRequests}
          onChange={(e) => handleSpecialRequestsChange(e.target.value)}
          placeholder="Any special requirements, dietary restrictions, or requests..."
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Total Summary */}
      <div className="bg-purple-900 text-white rounded-lg p-6">
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <DollarSign className="h-6 w-6" />
          Booking Total
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (8%):</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Service Fee (3.5%):</span>
            <span className="font-medium">${serviceFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-purple-700 pt-2 mt-2 flex justify-between text-xl font-bold">
            <span>TOTAL:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm">
        <p className="font-medium text-yellow-900 mb-2">📌 Important Information:</p>
        <ul className="list-disc list-inside space-y-1 text-yellow-800">
          <li>Please arrive 15 minutes before your booking time</li>
          <li>Digital waivers must be signed before entry</li>
          <li>Cancellations must be made 24 hours in advance</li>
          <li>Confirmation email will be sent to {data.customer?.email}</li>
        </ul>
      </div>
    </div>
  );
}

