import React, { useState } from 'react';
import { X, Calendar, Clock, Users, CreditCard, Plus, Minus, Receipt } from 'lucide-react';

interface VenueSelectionModalProps {
  venueType: 'tables' | 'bowling' | 'axe' | 'theater';
  venueId: string;
  onClose: () => void;
  onConfirm: (bookingDetails: any) => void;
}

export default function VenueSelectionModal({ venueType, venueId, onClose, onConfirm }: VenueSelectionModalProps) {
  const [bookingDetails, setBookingDetails] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '6:00 PM',
    duration: 60,
    customerName: '',
    email: '',
    phone: '',
    numberOfGuests: 1,
    specialRequests: '',
    addons: [] as Array<{ id: string; name: string; quantity: number; price: number }>
  });

  // Get venue-specific details
  const getVenueDetails = () => {
    switch (venueType) {
      case 'bowling':
        return {
          title: `Bowling Lane ${venueId.split('-')[1]}`,
          price: 25,
          image: 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg?auto=compress&cs=tinysrgb&w=800',
          addons: [
            { id: 'shoes', name: 'Bowling Shoes', price: 3.99 },
            { id: 'socks', name: 'Grip Socks', price: 2.99 },
            { id: 'food', name: 'Food Package', price: 19.99 },
            { id: 'drinks', name: 'Drinks Package', price: 15.99 }
          ]
        };
      case 'tables':
        return {
          title: `Table ${venueId.split('-')[2]}`,
          price: 0,
          image: 'https://images.pexels.com/photos/1484516/pexels-photo-1484516.jpeg?auto=compress&cs=tinysrgb&w=800',
          addons: [
            { id: 'appetizer', name: 'Appetizer Platter', price: 12.99 },
            { id: 'drinks', name: 'Drinks Package', price: 15.99 },
            { id: 'dessert', name: 'Dessert Platter', price: 9.99 }
          ]
        };
      case 'axe':
        return {
          title: `Axe Throwing Bay ${venueId.split('-')[1]}`,
          price: 30,
          image: 'https://images.pexels.com/photos/8989495/pexels-photo-8989495.jpeg?auto=compress&cs=tinysrgb&w=800',
          addons: [
            { id: 'instructor', name: 'Private Instructor', price: 25.99 },
            { id: 'food', name: 'Food Package', price: 19.99 },
            { id: 'drinks', name: 'Drinks Package', price: 15.99 }
          ]
        };
      case 'theater':
        return {
          title: `Movie Seat ${venueId}`,
          price: 12,
          image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
          addons: [
            { id: 'popcorn', name: 'Popcorn & Soda', price: 8.99 },
            { id: 'nachos', name: 'Nachos', price: 6.99 },
            { id: 'candy', name: 'Candy Box', price: 4.99 }
          ]
        };
      default:
        return {
          title: 'New Booking',
          price: 0,
          image: 'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=800',
          addons: []
        };
    }
  };

  const venueDetails = getVenueDetails();

  // Generate available time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 10; hour <= 20; hour++) {
      const hourStr = hour > 12 ? `${hour - 12}` : `${hour}`;
      slots.push(`${hourStr}:00 ${hour >= 12 ? 'PM' : 'AM'}`);
      slots.push(`${hourStr}:30 ${hour >= 12 ? 'PM' : 'AM'}`);
    }
    return slots;
  };

  const updateAddonQuantity = (addonId: string, delta: number) => {
    setBookingDetails(prev => {
      const currentAddons = [...prev.addons];
      const existingAddon = currentAddons.find(a => a.id === addonId);
      const addon = venueDetails.addons.find(a => a.id === addonId)!;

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
    const basePrice = venueDetails.price || 0;
    const addonsTotal = bookingDetails.addons.reduce(
      (sum, addon) => sum + (addon.price * addon.quantity),
      0
    );
    return basePrice + addonsTotal;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      ...bookingDetails,
      venueType,
      venueId,
      venueName: venueDetails.title,
      price: calculateTotal()
    });
  };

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

  const isFormValid = bookingDetails.date && 
                      bookingDetails.startTime && 
                      bookingDetails.customerName && 
                      bookingDetails.email &&
                      bookingDetails.phone;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-5xl mx-4 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">New Booking: {venueDetails.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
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
                    type="button"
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
                  {generateTimeSlots().map(time => (
                    <button
                      key={time}
                      type="button"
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
                <div className="grid grid-cols-5 gap-1 mb-2">
                  {[...Array(15)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setBookingDetails(prev => ({ ...prev, numberOfGuests: i + 1 }))}
                      className={`p-2 text-xs rounded-lg transition-all ${
                        bookingDetails.numberOfGuests === i + 1
                          ? 'bg-primary-500 text-white'
                          : 'border border-gray-200 hover:border-primary-300 bg-white text-gray-700'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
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
                value={bookingDetails.customerName}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, customerName: e.target.value }))}
                placeholder="Customer name"
                required
              />

              <input
                type="email"
                className="input w-full"
                value={bookingDetails.email}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Email address"
                required
              />

              <input
                type="tel"
                className="input w-full"
                value={bookingDetails.phone}
                onChange={(e) => setBookingDetails(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="Phone number"
                required
              />

              <textarea
                rows={3}
                className="input w-full resize-none"
                value={bookingDetails.specialRequests}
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

              <div className="bg-white p-3 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <img
                    src={venueDetails.image}
                    alt={venueDetails.title}
                    className="w-12 h-12 rounded-lg object-cover"
                    loading="lazy"
                    width="48"
                    height="48"
                  />
                  <div>
                    <h4 className="text-sm font-medium text-gray-800">{venueDetails.title}</h4>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span>1 hour</span>
                    </div>
                    <p className="text-primary-600 font-medium text-sm mt-0.5">
                      ${venueDetails.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-medium text-gray-700">Add-ons & Extras</h4>
                <div className="grid grid-cols-2 gap-2">
                  {venueDetails.addons.map(addon => (
                    <div key={addon.id} className="bg-white p-2 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-1">
                        <div>
                          <p className="text-xs font-medium text-gray-800">{addon.name}</p>
                          <p className="text-[10px] text-primary-600">${addon.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateAddonQuantity(addon.id, -1)}
                            className="p-0.5 rounded-lg hover:bg-gray-100 text-gray-500"
                            disabled={getAddonQuantity(addon.id) === 0}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs w-4 text-center text-gray-800">{getAddonQuantity(addon.id)}</span>
                          <button
                            type="button"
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
                  <span className="text-gray-800">${venueDetails.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Add-ons</span>
                  <span className="text-gray-800">
                    ${bookingDetails.addons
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

          <div className="flex justify-end gap-3 mt-6">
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
              <CreditCard className="w-4 h-4" />
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}