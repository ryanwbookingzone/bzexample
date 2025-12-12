import React, { useState } from 'react';
import { Clapperboard, ArrowLeft, Film, Clock, Users } from 'lucide-react';

interface TheaterSeatMapProps {
  theaterId: string;
  onVenueSelect: (venueId: string) => void;
  onBack: () => void;
}

export default function TheaterSeatMap({ theaterId, onVenueSelect, onBack }: TheaterSeatMapProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Get theater details based on ID
  const getTheaterDetails = () => {
    // This would normally come from a database or API
    return {
      id: theaterId,
      name: `Theater ${theaterId.split('-')[1]}`,
      currentMovie: 'Cosmic Adventure',
      showTimes: ['1:00 PM', '3:30 PM', '6:00 PM', '8:30 PM'],
      rating: 'PG-13',
      duration: '2h 15m'
    };
  };

  const theater = getTheaterDetails();

  // Generate theater layout
  const generateTheaterLayout = () => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const seatsPerRow = [14, 16, 16, 18, 18, 20, 20, 16];
    
    const layout = rows.map((row, rowIndex) => {
      const seats = Array.from({ length: seatsPerRow[rowIndex] }, (_, seatIndex) => {
        const seatNumber = seatIndex + 1;
        const seatId = `${row}${seatNumber}`;
        
        // Randomly assign seat status
        let status = 'available';
        const random = Math.random();
        if (random < 0.4) {
          status = 'occupied';
        } else if (random < 0.5) {
          status = 'reserved';
        }
        
        // Add gaps for aisles
        const isAisle = (
          (seatsPerRow[rowIndex] > 14 && (seatNumber === 5 || seatNumber === seatsPerRow[rowIndex] - 4)) ||
          (seatsPerRow[rowIndex] <= 14 && (seatNumber === 4 || seatNumber === seatsPerRow[rowIndex] - 3))
        );
        
        return {
          id: seatId,
          row,
          number: seatNumber,
          status,
          isAisle,
          type: rowIndex >= 6 ? 'premium' : 'standard'
        };
      });
      
      return { row, seats };
    });
    
    return layout;
  };

  const theaterLayout = generateTheaterLayout();

  const getSeatColor = (status: string, isSelected: boolean) => {
    if (isSelected) return 'bg-primary-500 text-white';
    
    switch (status) {
      case 'available':
        return 'bg-success-100 text-success-700 hover:bg-success-200';
      case 'occupied':
        return 'bg-danger-100 text-danger-700 cursor-not-allowed';
      case 'reserved':
        return 'bg-warning-100 text-warning-700 cursor-not-allowed';
      default:
        return 'bg-gray-100 text-gray-500 cursor-not-allowed';
    }
  };

  const handleSeatClick = (seatId: string, status: string) => {
    if (status !== 'available') return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
      onVenueSelect(seatId);
    }
  };

  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Clapperboard className="w-5 h-5 text-primary-500" />
          {theater.name} - Seating Chart
        </h3>
      </div>
      
      <div className="bg-white p-4 rounded-lg border border-gray-200 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-medium text-gray-800">{theater.currentMovie}</h4>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                {theater.rating}
              </span>
              <span className="text-xs text-gray-500">{theater.duration}</span>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>Next: {theater.showTimes[0]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col items-center">
        {/* Screen */}
        <div className="w-3/4 h-8 bg-gray-300 rounded-lg mb-8 flex items-center justify-center text-sm text-gray-600">
          Screen
        </div>
        
        {/* Seats */}
        <div className="space-y-2 mb-6">
          {theaterLayout.map(row => (
            <div key={row.row} className="flex items-center gap-1">
              <span className="text-xs font-medium text-gray-500 w-6">{row.row}</span>
              <div className="flex gap-1">
                {row.seats.map(seat => (
                  <React.Fragment key={seat.id}>
                    <button
                      onClick={() => handleSeatClick(seat.id, seat.status)}
                      className={`w-6 h-6 flex items-center justify-center text-xs font-medium rounded ${
                        getSeatColor(seat.status, selectedSeats.includes(seat.id))
                      } transition-colors`}
                      disabled={seat.status !== 'available'}
                      title={`${row.row}${seat.number} - ${seat.type}`}
                    >
                      <span className="text-black font-bold">{seat.number}</span>
                    </button>
                    {seat.isAisle && <div className="w-4"></div>}
                  </React.Fragment>
                ))}
              </div>
              <span className="text-xs font-medium text-gray-500 w-6">{row.row}</span>
            </div>
          ))}
        </div>
        
        {/* Legend */}
        <div className="flex gap-4 justify-center">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-success-100 border border-success-500 rounded"></div>
            <span className="text-xs text-gray-600">Available</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-danger-100 border border-danger-500 rounded"></div>
            <span className="text-xs text-gray-600">Occupied</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-warning-100 border border-warning-500 rounded"></div>
            <span className="text-xs text-gray-600">Reserved</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-primary-500 rounded"></div>
            <span className="text-xs text-gray-600">Selected</span>
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between">
        <button
          onClick={onBack}
          className="btn btn-outline flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Theaters
        </button>
        
        <div className="flex gap-2">
          {theater.showTimes.map((time, index) => (
            <button
              key={index}
              className="px-3 py-1.5 text-sm rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}