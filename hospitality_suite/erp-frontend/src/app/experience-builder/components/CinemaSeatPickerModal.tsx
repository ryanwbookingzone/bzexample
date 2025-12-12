'use client';

import React, { useState } from 'react';
import { X, Film, Clock, Users, DollarSign } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

interface CinemaSeatPickerModalProps {
  movie: any;
  onClose: () => void;
}

export default function CinemaSeatPickerModal({ movie, onClose }: CinemaSeatPickerModalProps) {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [showtime, setShowtime] = useState(movie.showtimes[0]);
  const [plan, setPlan] = useState<'standard' | 'premium' | 'vip'>('premium');
  
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;
  const bookedSeats = ['A1', 'A2', 'B5', 'C5', 'D6', 'E7'];
  
  const priceMap = {
    standard: 12,
    premium: 18,
    vip: 25,
  };
  
  const pricePerSeat = priceMap[plan];
  
  const plans = [
    { 
      id: 'standard' as const, 
      name: 'Standard', 
      price: 12, 
      features: ['Regular seat', 'Standard screen'] 
    },
    { 
      id: 'premium' as const, 
      name: 'Premium', 
      price: 18, 
      features: ['Recliner seat', 'Dolby Atmos', 'Reserved seating'] 
    },
    { 
      id: 'vip' as const, 
      name: 'VIP', 
      price: 25, 
      features: ['Luxury recliner', 'Private lounge', 'Waiter service', 'Complimentary snacks'] 
    },
  ];
  
  const handleSeatClick = (seatId: string) => {
    if (bookedSeats.includes(seatId)) return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatId));
    } else {
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };
  
  const handleConfirm = () => {
    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat');
      return;
    }
    
    addToCart({
      type: 'cinema',
      category: 'entertainment',
      title: movie.title,
      date: new Date(dateRange.startDate),
      time: showtime,
      duration: 120,
      durationUnit: 'minutes',
      quantity: selectedSeats.length,
      unitPrice: pricePerSeat,
      totalPrice: selectedSeats.length * pricePerSeat,
      resourceId: `screen-3`,
      details: {
        showtime,
        seats: selectedSeats,
        plan,
        genre: movie.genre,
        rating: movie.rating,
        posterUrl: movie.poster,
      },
    });
    
    toast.success(`Added ${selectedSeats.length} ${plan} seats for ${movie.title}!`);
    onClose();
  };
  
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <Film className="text-purple-600" size={28} />
            <div>
              <h2 className="text-2xl font-bold">{movie.title}</h2>
              <p className="text-gray-600">{movie.genre} • {movie.rating} • {movie.duration}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Step 1: Showtime */}
          <div>
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <Clock size={20} className="text-purple-600" />
              Step 1: Select Showtime
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {movie.showtimes.map((time: string) => (
                <button
                  key={time}
                  onClick={() => setShowtime(time)}
                  className={`px-4 py-3 rounded-lg border-2 transition-all ${
                    showtime === time
                      ? 'border-purple-500 bg-purple-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-bold">{time}</div>
                  <div className="text-sm text-gray-500">45 seats left</div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Step 2: Plan */}
          <div>
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <DollarSign size={20} className="text-purple-600" />
              Step 2: Select Plan
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {plans.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPlan(p.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    plan === p.id
                      ? 'border-purple-500 bg-purple-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-bold text-lg">{p.name}</div>
                  <div className="text-2xl font-bold text-purple-600 mb-2">${p.price}</div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {p.features.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>
          
          {/* Step 3: Seats */}
          <div>
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <Users size={20} className="text-purple-600" />
              Step 3: Select Seats
            </h3>
            
            {/* Screen */}
            <div className="mb-6">
              <div className="h-2 bg-gradient-to-b from-gray-700 to-gray-800 rounded-t-3xl mb-2"></div>
              <div className="text-center text-gray-500 text-sm font-medium">SCREEN</div>
            </div>
            
            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-200 rounded"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-500 rounded"></div>
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gray-300 rounded"></div>
                <span>Booked</span>
              </div>
            </div>
            
            {/* Seat Grid */}
            <div className="flex justify-center">
              <div>
                {rows.map(row => (
                  <div key={row} className="flex items-center gap-2 mb-2">
                    <div className="w-8 text-center font-bold text-gray-500">{row}</div>
                    <div className="flex gap-2">
                      {Array.from({ length: seatsPerRow }).map((_, idx) => {
                        const seatId = `${row}${idx + 1}`;
                        const isBooked = bookedSeats.includes(seatId);
                        const isSelected = selectedSeats.includes(seatId);
                        
                        return (
                          <button
                            key={seatId}
                            disabled={isBooked}
                            onClick={() => handleSeatClick(seatId)}
                            className={`w-10 h-10 rounded-lg text-xs font-medium transition-all ${
                              isBooked
                                ? 'bg-gray-300 cursor-not-allowed'
                                : isSelected
                                ? 'bg-green-500 text-white scale-110 shadow-lg'
                                : 'bg-purple-200 hover:bg-purple-300 hover:scale-105'
                            }`}
                            title={`${seatId} - ${plan} ($${pricePerSeat})`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>
                    <div className="w-8 text-center font-bold text-gray-500">{row}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Summary */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-gray-600 mb-1">Selected Seats</div>
                <div className="font-bold text-lg">
                  {selectedSeats.length === 0 
                    ? 'None selected' 
                    : selectedSeats.sort().join(', ')
                  }
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 mb-1">Total</div>
                <div className="text-3xl font-bold text-purple-600">
                  ${(selectedSeats.length * pricePerSeat).toFixed(2)}
                </div>
              </div>
            </div>
            
            <button
              disabled={selectedSeats.length === 0}
              onClick={handleConfirm}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              {selectedSeats.length === 0 
                ? 'Select seats to continue' 
                : `Add ${selectedSeats.length} ${plan} seat${selectedSeats.length === 1 ? '' : 's'} to Experience`
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

