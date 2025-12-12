'use client';

import React from 'react';
import { Hotel, Check } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

export default function HotelSection() {
  const { addToCart, dateRange, cartItems } = useExperienceBuilderStore();
  
  const hotels = [
    {
      id: 'room-1',
      type: 'Standard Room',
      pricePerNight: 159,
      features: ['Queen bed', 'WiFi', 'TV', 'Coffee maker'],
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
    },
    {
      id: 'room-2',
      type: 'Deluxe Suite',
      pricePerNight: 199,
      features: ['King bed', 'City view', 'Mini bar', 'Jacuzzi', 'Room service'],
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
    },
    {
      id: 'room-3',
      type: 'Family Suite',
      pricePerNight: 249,
      features: ['2 bedrooms', 'Kitchen', 'Living area', '2 bathrooms', 'Balcony'],
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg',
    },
  ];
  
  const startDate = new Date(dateRange.startDate);
  const endDate = new Date(dateRange.endDate);
  const nights = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  
  const hasHotelInCart = cartItems.some(item => item.type === 'hotel');
  
  const handleAddRoom = (room: typeof hotels[0]) => {
    if (hasHotelInCart) {
      toast.error('You already have a hotel room in your cart');
      return;
    }
    
    addToCart({
      type: 'hotel',
      category: 'accommodation',
      title: room.type,
      date: startDate,
      time: '15:00',
      duration: nights,
      durationUnit: 'nights',
      quantity: 1,
      unitPrice: room.pricePerNight * nights,
      totalPrice: room.pricePerNight * nights,
      resourceId: room.id,
      details: {
        pricePerNight: room.pricePerNight,
        checkIn: startDate.toISOString(),
        checkOut: endDate.toISOString(),
        features: room.features,
        imageUrl: room.image,
      },
    });
    
    toast.success(`Added ${room.type} for ${nights} night${nights === 1 ? '' : 's'}!`);
  };
  
  return (
    <div id="section-hotel" className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Hotel size={24} className="text-blue-600" />
          <h2 className="text-2xl font-bold">Hotel Rooms</h2>
        </div>
        <div className="text-sm text-gray-600">
          {nights} night{nights === 1 ? '' : 's'} • Check-in 3:00 PM
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {hotels.map((room) => {
          const totalPrice = room.pricePerNight * nights;
          const inCart = cartItems.some(item => item.resourceId === room.id);
          
          return (
            <div key={room.id} className="border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors">
              <div className="h-48 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.type}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{room.type}</h3>
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  ${room.pricePerNight}
                  <span className="text-sm text-gray-600 font-normal">/night</span>
                </div>
                <div className="text-sm text-gray-600 mb-3">
                  Total: ${totalPrice} ({nights} {nights === 1 ? 'night' : 'nights'})
                </div>
                
                <ul className="text-sm text-gray-600 space-y-1 mb-4">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check size={14} className="text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {inCart ? (
                  <div className="w-full py-3 bg-green-100 text-green-700 rounded-lg font-bold text-center flex items-center justify-center gap-2">
                    <Check size={20} />
                    Added to Cart
                  </div>
                ) : (
                  <button
                    onClick={() => handleAddRoom(room)}
                    disabled={hasHotelInCart}
                    className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {hasHotelInCart ? 'Room Already Selected' : 'Add to Experience'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

