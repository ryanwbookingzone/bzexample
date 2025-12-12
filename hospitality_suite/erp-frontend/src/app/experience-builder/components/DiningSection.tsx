'use client';

import React from 'react';
import { Utensils } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

export default function DiningSection() {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  
  const timeSlots = [
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', 
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
  ];
  
  const handleAddReservation = (time: string) => {
    addToCart({
      type: 'dining',
      category: 'restaurant',
      title: 'Dinner Reservation',
      date: new Date(dateRange.startDate),
      time,
      duration: 90,
      durationUnit: 'minutes',
      quantity: 4,
      unitPrice: 0,
      totalPrice: 0,
      resourceId: `table-${time}`,
      details: {
        partySize: 4,
        notes: '',
      },
    });
    
    toast.success(`Added dinner reservation at ${time}!`);
  };
  
  return (
    <div id="section-dining" className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Utensils size={24} className="text-orange-600" />
          <h2 className="text-2xl font-bold">Dining Reservations</h2>
        </div>
        <div className="text-sm text-gray-600">
          No charge for reservations
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">Reserve a table for your group (party of 4)</p>
      
      <div className="grid grid-cols-6 gap-3">
        {timeSlots.map(time => (
          <button
            key={time}
            onClick={() => handleAddReservation(time)}
            className="px-4 py-3 bg-gray-100 hover:bg-orange-600 hover:text-white rounded-lg font-medium transition-colors"
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
}

