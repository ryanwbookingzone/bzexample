import React, { useState } from 'react';
import { X, Calendar, Clock, Users, CreditCard, Plus, Minus, Receipt, Clapperboard, Popcorn } from 'lucide-react';

interface MovieTicketModalProps {
  movie: {
    id: string;
    title: string;
    genre: string;
    duration: string;
    rating: string;
    poster: string;
    showTimes: string[];
  };
  onClose: () => void;
  onConfirm: (bookingDetails: any) => void;
}

export default function MovieTicketModal({ movie, onClose, onConfirm }: MovieTicketModalProps) {
  const [bookingDetails, setBookingDetails] = useState({
    date: new Date().toISOString().split('T')[0],
    showTime: movie.showTimes[0],
    customerName: '',
    email: '',
    phone: '',
    numberOfTickets: 1,
    selectedSeats: [] as string[],
    concessions: [] as Array<{ id: string; name: string; quantity: number; price: number }>
  });

  // Concessions menu
  const concessions = [
    { id: 'popcorn-small', name: 'Small Popcorn', price: 5.99 },
    { id: 'popcorn-large', name: 'Large Popcorn', price: 7.99 },
    { id: 'soda-small', name: 'Small Soda', price: 3.99 },
    { id: 'soda-large', name: 'Large Soda', price: 5.99 },
    { id: 'combo-1', name: 'Popcorn & Soda Combo', price: 10.99 },
    { id: 'combo-2', name: 'Family Combo', price: 19.99 },
    { id: 'candy', name: 'Candy', price: 3.99 },
    { id: 'nachos', name: 'Nachos', price: 6.99 }
  ];

  // Generate theater layout for seat selection
  const generateTheaterLayout = () => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    const seatsPerRow = [10, 12, 12, 14, 14, 12];
    
    const layout = rows.map((row, rowIndex) => {
      const seats = Array.from({ length: seatsPerRow[rowIndex] }, (_, seatIndex) => {
        const seatNumber = seatIndex + 1;
        const seatId = `${row}${seatNumber}`;
        
        // Randomly assign seat status
        let status = 'available';
        const random = Math.random();
        if (random < 0.3) {
          status = 'occupied';
        }
        
        // Add gaps for aisles
        const isAisle = (
          (seatsPerRow[rowIndex] > 10 && (seatNumber === 4 || seatNumber === seatsPerRow[rowIndex] - 3)) ||
          (seatsPerRow[rowIndex] <= 10 && (seatNumber === 3 || seatNumber === seatsPerRow[rowIndex] - 2))
        );
        
        return {
          id: seatId,
          row,
          number: seatNumber,
          status,
          isAisle,
          type: rowIndex >= 4 ? 'premium' : 'standard'
        };
      });
      
      return { row, seats };
    });
    
    return layout;
  };

  const theaterLayout = generateTheaterLayout();

  const updateConcessionQuantity = (itemId: string, delta: number) => {
    setBookingDetails(prev => {
      const currentConcessions = [...prev.concessions];
      const existingItem = currentConcessions.find(a => a.id === itemId);
      const item = concessions.find(a => a.id === itemId)!;

      if (existingItem) {
        const newQuantity = existingItem.quantity + delta;
        if (newQuantity <= 0) {
          return {
            ...prev,
            concessions: currentConcessions.filter(a => a.id !== itemId)
          };
        }
        return {
          ...prev,
          concessions: currentConcessions.map(a =>
            a.id === itemId ? { ...a, quantity: newQuantity } : a
          )
        };
      } else if (delta > 0) {
        return {
          ...prev,
          concessions: [...currentConcessions, { ...item, quantity: 1 }]
        };
      }
      return prev;
    });
  };

  const getConcessionQuantity = (itemId: string) => {
    return bookingDetails.concessions?.find(a => a.id === itemId)?.quantity || 0;
  };

  const handleSeatClick = (seatId: string, status: string) => {
    if (status !== 'available') return;
    
    setBookingDetails(prev => {
      const currentSeats = [...prev.selectedSeats];
      
      if (currentSeats.includes(seatId)) {
        return {
          ...prev,
          selectedSeats: currentSeats.filter(id => id !== seatId)
        };
      } else {
        // Only allow selecting up to the number of tickets
        if (currentSeats.length < prev.numberOfTickets) {
          return {
            ...prev,
            selectedSeats: [...currentSeats, seatId]
          };
        }
      }
      
      return prev;
    });
  };

  const getSeatColor = (status: string, isSelected: boolean) => {
    if (isSelected) return 'bg-primary-500 text-white';
    
    switch (status) {
      case 'available':
        return 'bg-success-100 text-success-700 hover:bg-success-200';
      case 'occupied':
        return 'bg-danger-100 text-danger-700 cursor-not-allowed';
      default:
        return 'bg-gray-100 text-gray-500 cursor-not-allowed';
    }
  };

  const calculateTotal = () => {
    const ticketPrice = 12.99; // Base ticket price
    const ticketsTotal = ticketPrice * bookingDetails.numberOfTickets;
    const concessionsTotal = bookingDetails.concessions.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    return ticketsTotal + concessionsTotal;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm({
      ...bookingDetails,
      movieId: movie.id,
      movieTitle: movie.title,
      ticketPrice: 12.99,
      totalPrice: calculateTotal()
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
                      bookingDetails.showTime && 
                      bookingDetails.customerName && 
                      bookingDetails.email &&
                      bookingDetails.phone &&
                      bookingDetails.selectedSeats.length === bookingDetails.numberOfTickets;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-5xl mx-4 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Movie Tickets: {movie.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Movie Info and Date/Time Selection */}
            <div className="space-y-4">
              <div className="bg-white p-3 rounded-lg border border-gray-200">
                <div className="flex items-start gap-3">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-20 h-28 rounded-lg object-cover"
                    loading="lazy"
                    width="80"
                    height="112"
                  />
                  <div>
                    <h3 className="font-medium text-gray-800">{movie.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                        {movie.rating}
                      </span>
                      <span className="text-xs text-gray-500">{movie.duration}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{movie.genre}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-1 text-sm font-medium mb-2 text-gray-700">
                  <Calendar className="w-4 h-4 text-primary-500" />
                  Select Date
                </h4>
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
              </div>

              <div>
                <h4 className="flex items-center gap-1 text-sm font-medium mb-2 text-gray-700">
                  <Clock className="w-4 h-4 text-primary-500" />
                  Select Showtime
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {movie.showTimes.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setBookingDetails(prev => ({ ...prev, showTime: time }))}
                      className={`p-2 text-sm rounded-lg transition-all ${
                        bookingDetails.showTime === time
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
                  Number of Tickets
                </h4>
                <div className="grid grid-cols-5 gap-1 mb-2">
                  {[...Array(15)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        const newValue = i + 1;
                        setBookingDetails(prev => ({
                          ...prev,
                          numberOfTickets: newValue,
                          selectedSeats: prev.selectedSeats.slice(0, Math.min(newValue, prev.selectedSeats.length))
                        }));
                      }}
                      className={`p-2 text-xs rounded-lg transition-all ${
                        bookingDetails.numberOfTickets === i + 1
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
                  max="10"
                  className="input w-full"
                  value={bookingDetails.numberOfTickets}
                  onChange={(e) => {
                    const newValue = parseInt(e.target.value);
                    setBookingDetails(prev => ({
                      ...prev,
                      numberOfTickets: newValue,
                      // Clear selected seats if reducing ticket count
                      selectedSeats: prev.selectedSeats.slice(0, Math.min(newValue, prev.selectedSeats.length))
                    }));
                  }}
                />
              </div>
            </div>

            {/* Middle Column - Seat Selection */}
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Clapperboard className="w-4 h-4 text-primary-500" />
                Select Seats ({bookingDetails.selectedSeats.length}/{bookingDetails.numberOfTickets})
              </h3>

              <div className="flex flex-col items-center">
                {/* Screen */}
                <div className="w-full h-6 bg-gray-300 rounded-lg mb-4 flex items-center justify-center text-xs text-gray-600">
                  Screen
                </div>
                
                {/* Seats */}
                <div className="space-y-1 mb-4">
                  {theaterLayout.map(row => (
                    <div key={row.row} className="flex items-center gap-1">
                      <span className="text-xs font-medium text-gray-500 w-4">{row.row}</span>
                      <div className="flex gap-1">
                        {row.seats.map(seat => (
                          <React.Fragment key={seat.id}>
                            <button
                              type="button"
                              onClick={() => handleSeatClick(seat.id, seat.status)}
                              className={`w-5 h-5 flex items-center justify-center text-[10px] font-medium rounded ${
                                getSeatColor(seat.status, bookingDetails.selectedSeats.includes(seat.id))
                              } transition-colors`}
                              disabled={seat.status !== 'available'}
                              title={`${row.row}${seat.number} - ${seat.type}`}
                            >
                              <span className="text-black font-bold">{seat.number}</span>
                            </button>
                            {seat.isAisle && <div className="w-2"></div>}
                          </React.Fragment>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-gray-500 w-4">{row.row}</span>
                    </div>
                  ))}
                </div>
                
                {/* Legend */}
                <div className="flex gap-3 justify-center">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-success-100 border border-success-500 rounded"></div>
                    <span className="text-xs text-gray-600">Available</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-danger-100 border border-danger-500 rounded"></div>
                    <span className="text-xs text-gray-600">Occupied</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-primary-500 rounded"></div>
                    <span className="text-xs text-gray-600">Selected</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mt-4">
                <h4 className="text-sm font-medium text-gray-700">Customer Information</h4>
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
              </div>
            </div>

            {/* Right Column - Concessions and Order Summary */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Popcorn className="w-4 h-4 text-primary-500" />
                Concessions
              </h3>

              <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                {concessions.map(item => (
                  <div key={item.id} className="bg-white p-2 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <p className="text-xs font-medium text-gray-800">{item.name}</p>
                        <p className="text-[10px] text-primary-600">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateConcessionQuantity(item.id, -1)}
                          className="p-0.5 rounded-lg hover:bg-gray-100 text-gray-500"
                          disabled={getConcessionQuantity(item.id) === 0}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs w-4 text-center text-gray-800">{getConcessionQuantity(item.id)}</span>
                        <button
                          type="button"
                          onClick={() => updateConcessionQuantity(item.id, 1)}
                          className="p-0.5 rounded-lg hover:bg-gray-100 text-gray-500"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2 mt-4">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Tickets ({bookingDetails.numberOfTickets})</span>
                  <span className="text-gray-800">${(12.99 * bookingDetails.numberOfTickets).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">Concessions</span>
                  <span className="text-gray-800">
                    ${bookingDetails.concessions
                      .reduce((sum, item) => sum + (item.price * item.quantity), 0)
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

              <div className="bg-warning-50 border border-warning-200 p-3 rounded-lg mt-4">
                <p className="text-xs text-warning-700">
                  <strong>Note:</strong> Please select {bookingDetails.numberOfTickets} seats to continue.
                  {bookingDetails.selectedSeats.length > 0 && (
                    <span className="block mt-1">
                      Selected: {bookingDetails.selectedSeats.join(', ')}
                    </span>
                  )}
                </p>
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
              Purchase Tickets
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}