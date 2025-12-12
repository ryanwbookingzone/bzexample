import React, { useState } from 'react';
import { Axe, Users, Clock } from 'lucide-react';

interface AxeThrowingMapProps {
  onSeatSelect: (seatId: string) => void;
}

export default function AxeThrowingMap({ onSeatSelect }: AxeThrowingMapProps) {
  const [selectedBay, setSelectedBay] = useState<string | null>(null);

  // Generate axe throwing bays
  const bays = Array.from({ length: 8 }, (_, i) => ({
    id: `bay-${i + 1}`,
    number: i + 1,
    status: ['available', 'occupied', 'reserved', 'maintenance'][Math.floor(Math.random() * 4)],
    capacity: 4,
    currentOccupancy: Math.floor(Math.random() * 5),
    timeRemaining: Math.floor(Math.random() * 120)
  }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-success-500';
      case 'occupied':
        return 'bg-danger-500';
      case 'reserved':
        return 'bg-warning-500';
      case 'maintenance':
        return 'bg-gray-300';
      default:
        return 'bg-gray-300';
    }
  };

  const handleBayClick = (bayId: string) => {
    setSelectedBay(bayId);
    onSeatSelect(bayId);
  };

  return (
    <div className="h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Axe className="w-5 h-5 text-primary-500" />
        Axe Throwing Bays
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {bays.map(bay => (
          <div
            key={bay.id}
            onClick={() => bay.status === 'available' && handleBayClick(bay.id)}
            className={`relative bg-white border ${
              selectedBay === bay.id 
                ? 'border-primary-500 ring-2 ring-primary-200' 
                : 'border-gray-200'
            } rounded-lg p-4 ${
              bay.status === 'available' ? 'cursor-pointer hover:shadow-md' : 'opacity-80'
            } transition-all`}
          >
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-full ${getStatusColor(bay.status)}`}></div>
              <span className="text-xs text-gray-500 capitalize">{bay.status}</span>
            </div>
            
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center text-warning-600">
                <Axe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Bay {bay.number}</h4>
                <p className="text-xs text-gray-500">Standard Target</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>Capacity:</span>
                </div>
                <span className="font-medium text-gray-800">{bay.currentOccupancy}/{bay.capacity}</span>
              </div>
              
              {bay.status === 'occupied' && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Remaining:</span>
                  </div>
                  <span className="font-medium text-gray-800">{Math.floor(bay.timeRemaining / 60)}h {bay.timeRemaining % 60}m</span>
                </div>
              )}
              
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    bay.status === 'available' ? 'bg-success-500' : 
                    bay.status === 'occupied' ? 'bg-danger-500' : 
                    bay.status === 'reserved' ? 'bg-warning-500' : 'bg-gray-300'
                  }`}
                  style={{ width: `${(bay.currentOccupancy / bay.capacity) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}