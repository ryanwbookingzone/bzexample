import React, { useState } from 'react';
import { Clapperboard, Armchair } from 'lucide-react';

interface MovieTheaterMapProps {
  onVenueSelect: (venueId: string) => void;
}

export default function MovieTheaterMap({ onVenueSelect }: MovieTheaterMapProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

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
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Clapperboard className="w-5 h-5 text-primary-500" />
        Movie Theater Seating
      </h3>
      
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
    </div>
  );
}