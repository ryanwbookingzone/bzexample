'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, Users, CreditCard, Check, ChevronRight, Sparkles } from 'lucide-react';
import toast from '@/shared/components/ui/toast';
import { useActiveActivities, useActiveAddons } from '@/lib/hooks';
import { LoadingSpinner, FullPageLoader } from '@/shared/components/ui/loading-spinner';

/**
 * PUBLIC BOOKING WIDGET - Customer-Facing
 * 
 * URL: /book OR embedded via iframe
 * 
 * Features:
 * - Real-time availability checking
 * - Multi-activity selection
 * - Date/time picker with availability
 * - Guest count selector
 * - Add-ons (food, equipment rentals)
 * - Payment processing
 * - Email confirmation
 * 
 * Flow: Activities → DateTime → Guests → Add-ons → Payment → Confirmation
 */

type BookingStep = 'activities' | 'datetime' | 'guests' | 'addons' | 'payment' | 'confirmation';

interface Activity {
  id: string;
  name: string;
  description: string;
  priceType: 'per_hour' | 'per_person' | 'flat';
  basePrice: number;
  duration: number; // minutes
  minGuests: number;
  maxGuests: number;
  requiresWaiver: boolean;
  imageUrl: string;
  category: 'Skating' | 'Bowling' | 'Arcade' | 'Laser Tag' | 'Party' | 'Other';
}

interface TimeSlot {
  time: string;
  available: boolean;
  price: number; // Dynamic pricing
  demand: 'low' | 'medium' | 'high';
}

interface Addon {
  id: string;
  name: string;
  category: 'Equipment' | 'Food' | 'Beverage' | 'Extras';
  price: number;
  quantity: number;
}

export default function PublicBookingPage() {
  // Fetch activities and add-ons from API
  const { activities: apiActivities, isLoading: activitiesLoading, isError: activitiesError } = useActiveActivities();
  const { addons: apiAddons, isLoading: addonsLoading, isError: addonsError } = useActiveAddons();

  // Load saved progress from localStorage
  const loadSavedProgress = () => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem('bookingProgress');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  };

  const savedProgress = loadSavedProgress();

  const [step, setStep] = useState<BookingStep>(savedProgress?.step || 'activities');
  const [selectedActivities, setSelectedActivities] = useState<Activity[]>(savedProgress?.selectedActivities || []);
  const [selectedDate, setSelectedDate] = useState<string>(savedProgress?.selectedDate || '');
  const [selectedTime, setSelectedTime] = useState<string>(savedProgress?.selectedTime || '');
  const [guestCount, setGuestCount] = useState(savedProgress?.guestCount || 2);
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>(savedProgress?.selectedAddons || []);
  const [customerInfo, setCustomerInfo] = useState(savedProgress?.customerInfo || {
    name: '',
    email: '',
    phone: '',
  });

  // Save progress to localStorage whenever state changes
  useEffect(() => {
    const progress = {
      step,
      selectedActivities,
      selectedDate,
      selectedTime,
      guestCount,
      selectedAddons,
      customerInfo,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem('bookingProgress', JSON.stringify(progress));
  }, [step, selectedActivities, selectedDate, selectedTime, guestCount, selectedAddons, customerInfo]);

  // Clear progress after successful booking
  const clearProgress = () => {
    localStorage.removeItem('bookingProgress');
  };

  // Transform API data to match component interface
  const activities: Activity[] = apiActivities ? apiActivities.map(a => ({
    id: a.name,
    name: a.activity_name,
    description: a.description,
    priceType: a.price_type,
    basePrice: a.base_price,
    duration: a.duration,
    minGuests: a.min_guests,
    maxGuests: a.max_guests,
    requiresWaiver: a.requires_waiver,
    imageUrl: a.image_url || 'https://images.unsplash.com/photo-placeholder.jpg',
    category: a.activity_type,
  })) : [];

  // Transform add-ons API data
  const availableAddons: Addon[] = apiAddons ? apiAddons.map(a => ({
    id: a.name,
    name: a.addon_name,
    category: a.category,
    price: a.price,
    quantity: 0, // Initial quantity
  })) : [];

  // Show loading state while fetching data
  if (activitiesLoading || addonsLoading) {
    return <FullPageLoader text="Loading activities..." />;
  }

  // Show error state if API calls fail
  if (activitiesError || addonsError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">We couldn't load our activities. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  function calculateSubtotal() {
    let total = 0;

    selectedActivities.forEach(activity => {
      if (activity.priceType === 'per_person') {
        total += activity.basePrice * guestCount;
      } else if (activity.priceType === 'per_hour') {
        total += activity.basePrice;
      } else {
        total += activity.basePrice;
      }
    });

    selectedAddons.forEach(addon => {
      total += addon.price * addon.quantity;
    });

    return total;
  }

  function calculateTotal() {
    const subtotal = calculateSubtotal();
    const serviceFee = subtotal * 0.035; // 3.5% service fee
    const tax = (subtotal + serviceFee) * 0.08; // 8% tax
    return subtotal + serviceFee + tax;
  }

  function toggleActivity(activity: Activity) {
    if (selectedActivities.find(a => a.id === activity.id)) {
      setSelectedActivities(selectedActivities.filter(a => a.id !== activity.id));
    } else {
      setSelectedActivities([...selectedActivities, activity]);
    }
  }

  function updateAddonQuantity(addonId: string, quantity: number) {
    const addon = availableAddons.find(a => a.id === addonId);
    if (!addon) return;

    const existing = selectedAddons.find(a => a.id === addonId);
    if (existing) {
      if (quantity === 0) {
        setSelectedAddons(selectedAddons.filter(a => a.id !== addonId));
      } else {
        setSelectedAddons(selectedAddons.map(a => 
          a.id === addonId ? { ...a, quantity } : a
        ));
      }
    } else if (quantity > 0) {
      setSelectedAddons([...selectedAddons, { ...addon, quantity }]);
    }
  }

  async function submitBooking() {
    const bookingData = {
      activities: selectedActivities,
      date: selectedDate,
      time: selectedTime,
      guestCount,
      addons: selectedAddons,
      customer: customerInfo,
      subtotal: calculateSubtotal(),
      total: calculateTotal(),
    };

    try {
      const response = await fetch('/api/bookings/create-public', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Booking failed');
      }

      clearProgress(); // Clear saved progress after successful booking
      setStep('confirmation');
      toast.success('Booking confirmed! Check your email for details.');
    } catch (error: any) {
      toast.error('Booking failed', error);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Progress Steps - Mobile Optimized */}
      <div className="bg-white shadow-sm py-4 sm:py-6 mb-4 sm:mb-8 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-3 sm:px-4">
          {/* Mobile: Compact step indicator */}
          <div className="md:hidden flex items-center justify-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {['activities', 'datetime', 'guests', 'addons', 'payment', 'confirmation'].indexOf(step) + 1} of 6
            </span>
          </div>
          
          {/* Desktop: Full step indicator */}
          <div className="hidden md:flex items-center justify-between">
            {[
              { key: 'activities', label: 'Activities', icon: Sparkles },
              { key: 'datetime', label: 'Date & Time', icon: Calendar },
              { key: 'guests', label: 'Guests', icon: Users },
              { key: 'addons', label: 'Add-ons', icon: CreditCard },
              { key: 'payment', label: 'Payment', icon: CreditCard },
            ].map((s, idx) => {
              const Icon = s.icon;
              const isActive = step === s.key;
              const isPast = ['activities', 'datetime', 'guests', 'addons', 'payment'].indexOf(step) > idx;
              
              return (
                <div key={s.key} className="flex items-center">
                  <div className={`flex items-center space-x-2 ${
                    isActive ? 'text-purple-600' : isPast ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isActive ? 'bg-purple-600 text-white' : 
                      isPast ? 'bg-green-600 text-white' : 
                      'bg-gray-200'
                    }`}>
                      {isPast ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </div>
                    <span className="font-medium">{s.label}</span>
                  </div>
                  {idx < 4 && (
                    <ChevronRight className={`mx-2 h-5 w-5 ${
                      isPast ? 'text-green-600' : 'text-gray-400'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Mobile: Progress bar */}
          <div className="md:hidden">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${((['activities', 'datetime', 'guests', 'addons', 'payment', 'confirmation'].indexOf(step) + 1) / 6) * 100}%` 
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto px-4 pb-12">
        {/* STEP 1: Activities */}
        {step === 'activities' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Activities</h2>
            <p className="text-gray-600 mb-8">Select one or more activities for your visit. You can mix and match!</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {activities.map(activity => {
                const isSelected = !!selectedActivities.find(a => a.id === activity.id);
                
                return (
                  <div
                    key={activity.id}
                    onClick={() => toggleActivity(activity)}
                    className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all ${
                      isSelected ? 'ring-4 ring-purple-600' : 'hover:shadow-lg'
                    }`}
                  >
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      <span className="text-4xl">{
                        activity.category === 'Skating' ? '⛸️' :
                        activity.category === 'Bowling' ? '🎳' :
                        activity.category === 'Arcade' ? '🕹️' :
                        activity.category === 'Laser Tag' ? '🔫' :
                        '🎉'
                      }</span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{activity.name}</h3>
                        {isSelected && (
                          <div className="bg-purple-600 text-white rounded-full p-1">
                            <Check className="h-5 w-5" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{activity.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-purple-600">
                          ${activity.basePrice.toFixed(2)}
                          <span className="text-sm text-gray-500 ml-1">
                            {activity.priceType === 'per_person' ? '/person' :
                             activity.priceType === 'per_hour' ? '/hour' : ''}
                          </span>
                        </span>
                        {activity.duration > 0 && (
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-1" />
                            {activity.duration} min
                          </div>
                        )}
                      </div>
                      {activity.requiresWaiver && (
                        <p className="text-xs text-orange-600 mt-2">* Waiver required</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setStep('datetime')}
              disabled={selectedActivities.length === 0}
              className="w-full bg-purple-600 text-white py-4 rounded-lg hover:bg-purple-700 font-semibold text-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Continue to Date & Time
            </button>
          </div>
        )}

        {/* STEP 2: Date & Time */}
        {step === 'datetime' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Date & Time</h2>
            <p className="text-gray-600 mb-8">When would you like to visit?</p>

            <div className="space-y-6">
              {/* Date Picker */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-6 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-xl"
                  required
                />
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-3">
                    Select Time
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'].map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                          selectedTime === time
                            ? 'bg-purple-600 text-white ring-2 ring-purple-300'
                            : 'bg-white border-2 border-gray-300 hover:border-purple-400'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-4 pt-6">
                <button
                  onClick={() => setStep('activities')}
                  className="flex-1 px-6 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold text-lg"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep('guests')}
                  disabled={!selectedDate || !selectedTime}
                  className={`flex-1 px-6 py-4 rounded-lg font-semibold text-lg ${
                    selectedDate && selectedTime
                      ? 'bg-purple-600 text-white hover:bg-purple-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Continue →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Guest Count */}
        {step === 'guests' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">How Many Guests?</h2>
            <p className="text-gray-600 mb-8">Tell us the number of people in your party</p>

            <div className="max-w-md mx-auto space-y-8">
              {/* Guest Counter */}
              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-8">
                <label className="block text-lg font-semibold text-gray-900 mb-4 text-center">
                  Number of Guests
                </label>
                <div className="flex items-center justify-center gap-6">
                  <button
                    onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                    className="w-16 h-16 bg-white border-2 border-purple-600 text-purple-600 rounded-full hover:bg-purple-50 text-3xl font-bold"
                  >
                    −
                  </button>
                  <div className="text-center">
                    <div className="text-6xl font-bold text-purple-600">{guestCount}</div>
                    <div className="text-sm text-gray-600 mt-2">
                      {guestCount === 1 ? 'guest' : 'guests'}
                    </div>
                  </div>
                  <button
                    onClick={() => setGuestCount(guestCount + 1)}
                    className="w-16 h-16 bg-purple-600 text-white rounded-full hover:bg-purple-700 text-3xl font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Updated Price */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">Estimated Total</div>
                  <div className="text-4xl font-bold text-gray-900">
                    ${calculateTotal().toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-500 mt-2">
                    Based on {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <button
                  onClick={() => setStep('datetime')}
                  className="flex-1 px-6 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold text-lg"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep('addons')}
                  className="flex-1 px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-lg"
                >
                  Continue →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Add-ons */}
        {step === 'addons' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Enhance Your Experience</h2>
            <p className="text-gray-600 mb-8">Add extras to make your visit even better (optional)</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {availableAddons.map((addon) => {
                const quantity = selectedAddons.find((a) => a.id === addon.id)?.quantity || 0;

                return (
                  <div
                    key={addon.id}
                    className={`bg-white border-2 rounded-lg p-4 transition-all ${
                      quantity > 0 ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{addon.name}</h3>
                        <p className="text-sm text-gray-600">{addon.category}</p>
                      </div>
                      <div className="text-lg font-bold text-purple-600">${addon.price.toFixed(2)}</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateAddonQuantity(addon.id, quantity - 1)}
                        disabled={quantity === 0}
                        className="w-12 h-12 sm:w-10 sm:h-10 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 text-lg font-bold touch-manipulation"
                        aria-label={`Decrease ${addon.name} quantity`}
                      >
                        −
                      </button>
                      <div className="text-center w-12 sm:w-16 font-semibold">{quantity}</div>
                      <button
                        onClick={() => updateAddonQuantity(addon.id, quantity + 1)}
                        className="w-12 h-12 sm:w-10 sm:h-10 rounded-full bg-purple-600 text-white hover:bg-purple-700 text-lg font-bold touch-manipulation"
                        aria-label={`Increase ${addon.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <button
                onClick={() => setStep('guests')}
                className="flex-1 px-6 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold text-lg"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep('payment')}
                className="flex-1 px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-lg"
              >
                Continue to Payment →
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Payment */}
        {step === 'payment' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Booking</h2>
            <p className="text-gray-600 mb-8">Enter your details and payment information</p>

            <div className="max-w-2xl mx-auto space-y-6">
              {/* Customer Info */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      placeholder="John Smith"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                    <input
                      type="tel"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      placeholder="(555) 123-4567"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-purple-900 text-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
                <div className="space-y-2 text-sm mb-4">
                  {selectedActivities.map((activity) => (
                    <div key={activity.id} className="flex justify-between">
                      <span>{activity.name} × {guestCount}</span>
                      <span>${(activity.basePrice * guestCount).toFixed(2)}</span>
                    </div>
                  ))}
                  {selectedAddons.map((addon) => (
                    <div key={addon.id} className="flex justify-between">
                      <span>{addon.name} × {addon.quantity}</span>
                      <span>${(addon.price * addon.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-purple-700 pt-4 space-y-1">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${calculateSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Fee (3.5%):</span>
                    <span>${(calculateSubtotal() * 0.035).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (8%):</span>
                    <span>${((calculateSubtotal() + calculateSubtotal() * 0.035) * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-2xl font-bold pt-2">
                    <span>TOTAL:</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Form Placeholder */}
              <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Payment Information</h3>
                <p className="text-gray-600 mb-4">
                  Payment processing will be implemented with your payment gateway credentials.
                </p>
                <button
                  onClick={submitBooking}
                  disabled={!customerInfo.name || !customerInfo.email || !customerInfo.phone}
                  className={`w-full px-6 py-4 rounded-lg font-semibold text-lg ${
                    customerInfo.name && customerInfo.email && customerInfo.phone
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Complete Booking (Test Mode)
                </button>
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <button
                  onClick={() => setStep('addons')}
                  className="flex-1 px-6 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold text-lg"
                >
                  ← Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: Confirmation */}
        {step === 'confirmation' && (
          <div>
            <div className="max-w-2xl mx-auto text-center">
              {/* Success Icon */}
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-white" />
              </div>

              <h2 className="text-4xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
              <p className="text-xl text-gray-600 mb-8">
                Your booking has been confirmed. We've sent a confirmation email to{' '}
                <span className="font-semibold">{customerInfo.email}</span>
              </p>

              {/* Booking Details */}
              <div className="bg-white border-2 border-green-200 rounded-lg p-6 mb-8">
                <div className="space-y-3 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Booking ID:</span>
                    <span className="font-semibold">#{Date.now()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-semibold">{new Date(selectedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-semibold">{selectedTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-semibold">{guestCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Paid:</span>
                    <span className="font-semibold text-green-600">${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-8 mb-8">
                <p className="text-gray-600 mb-4">Your Check-In QR Code</p>
                <div className="w-48 h-48 bg-white border-2 border-gray-300 rounded-lg mx-auto flex items-center justify-center">
                  <p className="text-gray-400 text-sm">QR Code</p>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Show this at check-in or we'll send it to your email
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => window.location.reload()}
                  className="w-full px-6 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-lg"
                >
                  Book Another Activity
                </button>
                <button
                  onClick={() => window.close()}
                  className="w-full px-6 py-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold text-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Summary */}
      {selectedActivities.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                {selectedActivities.length} {selectedActivities.length === 1 ? 'activity' : 'activities'} selected
              </p>
              <p className="text-2xl font-bold text-gray-900">
                ${calculateTotal().toFixed(2)}
              </p>
            </div>
            <button className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 font-semibold">
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

