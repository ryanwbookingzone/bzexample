'use client';

/**
 * Cinema Seat Selection
 * Interactive theater seating with real-time availability
 * NOW WITH ROOM CHARGING! 🎬
 */

import React, { useState } from 'react';
import { ChevronLeft, Users, DollarSign, Clock, Film, CreditCard, Home } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { RoomChargeModal } from '@/components/payments/RoomChargeModal';

interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'standard' | 'premium' | 'vip';
  status: 'available' | 'selected' | 'booked';
  price: number;
}

export default function CinemaSeatSelectionPage() {
  const router = useRouter();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash' | 'room'>('card');
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [showRoomCharge, setShowRoomCharge] = useState(false);

  // Mock movie data - TODO: Get from search params or API
  const movie = {
    title: 'The Last Stand',
    showTime: '7:30 PM',
    date: 'Today',
    duration: '2h 15m',
    screen: 'Theater 1'
  };

  // Generate seat grid (10 rows x 12 seats)
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 12;

  // Mock booked seats
  const bookedSeats = ['A1', 'A2', 'C5', 'D6', 'E7', 'F8'];

  // Price tiers
  const getSeatPrice = (row: string): { type: string; price: number } => {
    const rowIndex = rows.indexOf(row);
    if (rowIndex < 2) return { type: 'vip', price: 15 }; // Front rows
    if (rowIndex < 6) return { type: 'premium', price: 12 }; // Middle rows
    return { type: 'standard', price: 10 }; // Back rows
  };

  const handleSeatClick = (seatId: string) => {
    if (bookedSeats.includes(seatId)) return; // Can't select booked seats

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const getSeatStatus = (seatId: string): string => {
    if (bookedSeats.includes(seatId)) return 'booked';
    if (selectedSeats.includes(seatId)) return 'selected';
    return 'available';
  };

  const getSeatColor = (seatId: string, row: string): string => {
    const status = getSeatStatus(seatId);
    const { type } = getSeatPrice(row);

    if (status === 'booked') return 'bg-gray-400 cursor-not-allowed';
    if (status === 'selected') return 'bg-green-500 hover:bg-green-600 shadow-lg';
    
    // Available seats
    if (type === 'vip') return 'bg-purple-500 hover:bg-purple-600 cursor-pointer';
    if (type === 'premium') return 'bg-blue-500 hover:bg-blue-600 cursor-pointer';
    return 'bg-gray-600 hover:bg-gray-700 cursor-pointer';
  };

  const calculateTotal = (): number => {
    return selectedSeats.reduce((total, seatId) => {
      const row = seatId[0];
      const { price } = getSeatPrice(row);
      return total + price;
    }, 0);
  };

  const handleConfirmBooking = () => {
    // TODO: Create booking in Supabase/Frappe
    console.log('Booking:', {
      movie: movie.title,
      showTime: movie.showTime,
      seats: selectedSeats,
      total: calculateTotal()
    });
    alert(`Booking confirmed!\nSeats: ${selectedSeats.join(', ')}\nTotal: $${calculateTotal()}`);
    router.push('/cinema');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ChevronLeft size={20} />
          Back to Movies
        </button>

        {/* Movie Info */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Film size={24} className="text-purple-400" />
                <h1 className="text-3xl font-bold">{movie.title}</h1>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {movie.showTime}
                </span>
                <span>•</span>
                <span>{movie.date}</span>
                <span>•</span>
                <span>{movie.duration}</span>
                <span>•</span>
                <span>{movie.screen}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 mb-1">Selected Seats</div>
              <div className="text-3xl font-bold text-purple-400">
                {selectedSeats.length}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-600 rounded"></div>
              <span>Standard ($10)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded"></div>
              <span>Premium ($12)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-purple-500 rounded"></div>
              <span>VIP ($15)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-500 rounded"></div>
              <span>Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gray-400 rounded"></div>
              <span>Booked</span>
            </div>
          </div>
        </div>

        {/* Screen */}
        <div className="mb-12">
          <div className="bg-gradient-to-b from-gray-700 to-gray-800 h-2 rounded-t-3xl mb-2"></div>
          <div className="text-center text-gray-400 text-sm">SCREEN</div>
        </div>

        {/* Seat Grid */}
        <div className="mb-8 flex justify-center">
          <div className="inline-block">
            {rows.map((row) => (
              <div key={row} className="flex items-center gap-2 mb-2">
                {/* Row Label */}
                <div className="w-8 text-center font-bold text-gray-400">{row}</div>
                
                {/* Seats */}
                <div className="flex gap-2">
                  {Array.from({ length: seatsPerRow }).map((_, index) => {
                    const seatNumber = index + 1;
                    const seatId = `${row}${seatNumber}`;
                    const status = getSeatStatus(seatId);

                    return (
                      <button
                        key={seatId}
                        onClick={() => handleSeatClick(seatId)}
                        disabled={status === 'booked'}
                        className={`
                          w-10 h-10 rounded-lg font-medium text-xs transition-all
                          ${getSeatColor(seatId, row)}
                          ${status === 'selected' ? 'scale-110' : ''}
                        `}
                        title={`${seatId} - ${getSeatPrice(row).type} ($${getSeatPrice(row).price})`}
                      >
                        {seatNumber}
                      </button>
                    );
                  })}
                </div>
                
                {/* Row Label (Right) */}
                <div className="w-8 text-center font-bold text-gray-400">{row}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Summary */}
        {selectedSeats.length > 0 && !showPaymentOptions && (
          <div className="bg-gray-800 rounded-xl p-6 sticky bottom-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-6 mb-2">
                  <div className="flex items-center gap-2">
                    <Users size={20} className="text-gray-400" />
                    <span className="font-medium">{selectedSeats.length} Ticket{selectedSeats.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="text-sm text-gray-400">
                    Seats: {selectedSeats.join(', ')}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={20} className="text-green-400" />
                  <span className="text-2xl font-bold text-green-400">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowPaymentOptions(true)}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {/* Payment Options */}
        {showPaymentOptions && (
          <div className="bg-gray-800 rounded-xl p-6 sticky bottom-6">
            <h3 className="text-xl font-bold mb-4">Select Payment Method</h3>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center space-y-2 ${
                  paymentMethod === 'card'
                    ? 'border-purple-500 bg-purple-900/50'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-purple-400' : 'text-gray-400'}`} />
                <span className="font-medium">Credit Card</span>
              </button>
              
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center space-y-2 ${
                  paymentMethod === 'cash'
                    ? 'border-purple-500 bg-purple-900/50'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <DollarSign className={`w-8 h-8 ${paymentMethod === 'cash' ? 'text-purple-400' : 'text-gray-400'}`} />
                <span className="font-medium">Cash</span>
              </button>
              
              <button
                onClick={() => setPaymentMethod('room')}
                className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center space-y-2 ${
                  paymentMethod === 'room'
                    ? 'border-purple-500 bg-purple-900/50'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <Home className={`w-8 h-8 ${paymentMethod === 'room' ? 'text-purple-400' : 'text-gray-400'}`} />
                <span className="font-medium">Charge to Room</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-700">
              <div>
                <div className="text-sm text-gray-400 mb-1">Total Amount</div>
                <div className="text-2xl font-bold text-green-400">
                  ${calculateTotal().toFixed(2)}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPaymentOptions(false)}
                  className="px-6 py-3 border border-gray-600 rounded-lg font-medium hover:bg-gray-700 transition-colors"
                >
                  Back
                </button>
                {paymentMethod === 'room' ? (
                  <button
                    onClick={() => {
                      setShowPaymentOptions(false);
                      setShowRoomCharge(true);
                    }}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2"
                  >
                    <Home size={20} />
                    Charge to Room
                  </button>
                ) : (
                  <button
                    onClick={handleConfirmBooking}
                    className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all"
                  >
                    Confirm Booking
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Room Charge Modal */}
      {showRoomCharge && (
        <RoomChargeModal
          amount={calculateTotal()}
          description={`${movie.title} - ${selectedSeats.length} ticket${selectedSeats.length !== 1 ? 's' : ''} - Seats: ${selectedSeats.join(', ')}`}
          itemType="Activity"
          department="Cinema"
          sourceSystem="Cinema"
          sourceTransactionId={`CINEMA-${Date.now()}`}
          onSuccess={(folioId) => {
            console.log('Room charged successfully! Folio:', folioId);
            setShowRoomCharge(false);
            handleConfirmBooking(); // Complete the booking
          }}
          onCancel={() => {
            setShowRoomCharge(false);
            setShowPaymentOptions(true); // Go back to payment options
          }}
        />
      )}
    </div>
  );
}
