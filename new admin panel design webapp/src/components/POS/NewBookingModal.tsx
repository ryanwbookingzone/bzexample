import React, { useState } from 'react';
import { Calendar, Clock, Users, CreditCard, X, Plus, Minus, Receipt } from 'lucide-react';

interface NewBookingModalProps {
  onClose: () => void;
  onConfirm: (booking: BookingDetails) => void;
  selectedActivity?: {
    id: string;
    name: string;
    price: number;
    duration: string;
    image: string;
  };
}

export interface BookingDetails {
  activityName: string;
  date: string;
  startTime: string;
  duration: number;
  customerName?: string;
  email?: string;
  phone?: string;
  numberOfGuests: number;
  specialRequests?: string;
  price: number;
  addons: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
}

export default function NewBookingModal({ onClose, onConfirm, selectedActivity }: NewBookingModalProps) {
  const [bookingDetails, setBookingDetails] = useState<Partial<BookingDetails>>({
    date: new Date().toISOString().split('T')[0],
    numberOfGuests: 1,
    addons: []
  });

  const addons = [
    { id: 'socks', name: 'Grip Socks', price: 3.99 },
    { id: 'locker', name: 'Locker Rental', price: 5.99 },
    { id: 'instructor', name: 'Private Instructor', price: 29.99 },
    { id: 'photo', name: 'Photo Package', price: 19.99 }
  ];

  const timeSlots = [
    '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
    '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];

  const nextTwoWeeks = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      date: date.toISOString().split('T')[0],
      dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: date.getDate(),
      isToday: i === 0
    };
  });

  const handleConfirm = () => {
    if (bookingDetails.date && bookingDetails.startTime) {
      onConfirm({
        ...bookingDetails,
        activityName: selectedActivity?.name || '',
        duration: 60,
        price: calculateTotal(),
        addons: bookingDetails.addons || [],
        numberOfGuests: bookingDetails.numberOfGuests || 1
      } as BookingDetails);
    }
  };

  const updateAddonQuantity = (addonId: string, delta: number) => {
    setBookingDetails(prev => {
      const currentAddons = prev.addons || [];
      const existingAddon = currentAddons.find(a => a.id === addonId);
      const addon = addons.find(a => a.id === addonId)!;

      if (existingAddon) {
        const newQuantity = existingAddon.quantity + delta;
        if (newQuantity <= 0) {
          return {
            ...prev,
            addons: currentAddons.filter(a => a.id !== addonId)
          };
        }
        return {
          ...prev,
          addons: currentAddons.map(a =>
            a.id === addonId ? { ...a, quantity: newQuantity } : a
          )
        };
      } else if (delta > 0) {
        return {
          ...prev,
          addons: [...currentAddons, { ...addon, quantity: 1 }]
        };
      }
      return prev;
    });
  };

  const getAddonQuantity = (addonId: string) => {
    return bookingDetails.addons?.find(a => a.id === addonId)?.quantity || 0;
  };

  const calculateTotal = () => {
    const basePrice = selectedActivity?.price || 0;
    const addonsTotal = (bookingDetails.addons || []).reduce(
      (sum, addon) => sum + (addon.price * addon.quantity),
      0
    );
    return basePrice + addonsTotal;
  };

  const isFormValid = bookingDetails.date && bookingDetails.startTime;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-5xl mx-4 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">New Booking: {selectedActivity?.name}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Date and Time Selection */}
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Calendar className="w-4 h-4 text-primary-500" />
                Select Date & Time
              </h3>

              <div className="grid grid-cols-7 gap-1">
                {nextTwoWeeks.map((day) => (
                  <button
                    key={day.date}
                    onClick={() => setBookingDetails(prev => ({ ...prev, date: day.date }))}
                    className={`p-2 rounded-lg flex flex-col items-center transition-all ${
                      bookingDetails.date === day.date
                        ? 'bg-primary-500 text-white'
                        : 'border border-gray-200 hover:border-primary-300 bg-white'
                    }`}
                  >
                    <span className="text-[10px] font-medium">{day.dayName}</span>
                    <span className="text-sm font-semibold mt-0.5">{day.dayNumber}</span>
                  </button>
                ))}
              </div>

              <div>
                <h4 className="flex items-center gap-1 text-xs font-medium mb-2 text-gray-700">
                  <Clock className="w-3 h-3 text-primary-500" />
                  Available Times
                </h4>
                <div className="grid grid-cols-4 gap-1">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setBookingDetails(prev => ({ ...prev, startTime: time }))}
                      className={`p-2 text-xs rounded-lg transition-all ${
                        bookingDetails.startTime === time
                          ? 'bg-primary-500 text-white'
                          : 'border border-gray-200 hover:border-primary-300 bg-white text-gray-700'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-1 text-xs font-medium mb-2 text-gray-700">
                  <Users className="w-3 h-3 text-primary-500" />
                  Number of Guests
                </h4>
                <input
                  type="number"
                  min="1"
                  max="50"
                  className="input w-full"
                  value={bookingDetails.numberOfGuests}
                  onChange={(e) => setBookingDetails(prev => ({ ...prev, numberOfGuests: parseInt(e.target.value) }))}
                />
              </div>
            </div>

            {/* Middle Column - Customer Details */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Users className="w-4 h-4 text-primary-500" />
                Customer Details
              </h3>

              <input
                type="text"
                className="input w-full"
                value={bookingDetails.customerName || ''}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, customerName: e.target.value }))}
                placeholder="Customer name"
              />

              <input
                type="email"
                className="input w-full"
                value={bookingDetails.email || ''}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Email address"
              />

              <input
                type="tel"
                className="input w-full"
                value={bookingDetails.phone || ''}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone number"
              />

              <textarea
                rows={3}
                className="input w-full resize-none"
                value={bookingDetails.specialRequests || ''}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, specialRequests: e.target.value }))}
                placeholder="Special requests or notes"
              />
            </div>

            {/* Right Column - Order Summary */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Receipt className="w-4 h-4 text-primary-500" />
                Order Summary
              </h3>

              {selectedActivity && (
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedActivity.image}
                      alt={selectedActivity.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="text-sm font-medium text-gray-800">{selectedActivity.name}</h4>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>{selectedActivity.duration}</span>
                      </div>
                      <p className="text-primary-600 font-medium text-sm mt-0.5">
                        ${selectedActivity.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <h4 className="text-xs font-medium text-gray-700">Add-ons & Extras</h4>
                <div className="grid grid-cols-2 gap-2">
                  {addons.map(addon => (
                    <div key={addon.id} className="bg-white p-2 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <p className="text-xs font-medium text-gray-800">{addon.name}</p>
                          <p className="text-[10px] text-primary-600">${addon.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateAddonQuantity(addon.id, -1)}
                            className="p-0.5 rounded-lg hover:bg-gray-100 text-gray-500"
                            disabled={getAddonQuantity(addon.id) === 0}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs w-4 text-center text-gray-800">{getAddonQuantity(addon.id)}</span>
                          <button
                            onClick={() => updateAddonQuantity(addon.id, 1)}
                            className="p-0.5 rounded-lg hover:bg-gray-100 text-gray-500"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Activity</span>
                  <span className="text-gray-800">${selectedActivity?.price.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Add-ons</span>
                  <span className="text-gray-800">
                    ${(bookingDetails.addons || [])
                      .reduce((sum, addon) => sum + (addon.price * addon.quantity), 0)
                      .toFixed(2)}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <div className="flex justify-between font-medium">
                    <span className="text-sm text-gray-800">Total</span>
                    <span className="text-primary-600">${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="btn btn-outline"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={!isFormValid}
              className="btn btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CreditCard className="w-4 h-4" />
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}