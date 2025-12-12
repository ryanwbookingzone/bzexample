import React, { useState, useEffect, useMemo, useCallback } from 'react';
import POS from './POS';
import { useStore } from '../../store/useStore';
import { Booking } from '../../types';

interface POSSystemProps {
  selectedBookingId?: string | null;
  onBookingSelected?: () => void;
}

const POSSystem: React.FC<POSSystemProps> = ({ selectedBookingId, onBookingSelected }) => {
  const { addBooking, bookings, activities, customers } = useStore();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [orderItems, setOrderItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load booking details when selectedBookingId changes
  useEffect(() => {
    if (selectedBookingId) {
      setIsLoading(true);
      setOrderItems([]); // Reset order items first
      
      const booking = bookings.find(b => b.id === selectedBookingId);
      if (booking) {
        setSelectedBooking(booking);
        // Use the booking's order items directly
        setOrderItems(booking.orderItems || []);
        setIsLoading(false);
      } else {
        setSelectedBooking(null);
        setIsLoading(false);
      }
    } else {
      setSelectedBooking(null);
      setIsLoading(false);
    }
  }, [selectedBookingId, bookings, activities]);

  // Memoize the activity image mapping function
  const getActivityImage = useCallback((type: string) => {
    switch (type) {
      case 'bowling':
        return 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg';
      case 'escape-room':
        return 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg';
      case 'axe-throwing':
        return 'https://images.pexels.com/photos/8989495/pexels-photo-8989495.jpeg';
      case 'arcade':
        return 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg';
      case 'concert':
        return 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg';
      case 'sports':
        return 'https://images.pexels.com/photos/3659173/pexels-photo-3659173.jpeg';
      default:
        return 'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg';
    }
  }, []);

  const handleBookingCreated = useCallback((bookingDetails: any) => {
    const booking = {
      id: crypto.randomUUID(),
      activityId: 'bowling-1', // Default activity
      customerId: 'customer-1', // Default customer
      startTime: new Date(`${bookingDetails.date} ${bookingDetails.startTime}`),
      endTime: new Date(`${bookingDetails.date} ${bookingDetails.startTime}`),
      status: 'confirmed',
      totalAmount: bookingDetails.price,
      paymentStatus: 'pending',
      guestCount: bookingDetails.numberOfGuests,
      checkedIn: false
    };

    addBooking(booking);
  }, [addBooking]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
          <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50">
      <div className="h-full max-w-[1920px] mx-auto">
        <POS 
          onBookingCreated={handleBookingCreated} 
          initialOrderItems={orderItems}
          selectedBooking={selectedBooking}
          onBookingProcessed={onBookingSelected}
        />
      </div>
    </div>
  );
};

export default React.memo(POSSystem);