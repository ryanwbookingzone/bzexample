import React, { useState } from 'react';
import { Scaling as Bowling, Users, Clock } from 'lucide-react';

interface BowlingLaneMapProps {
  onSeatSelect: (seatId: string) => void;
}

export default function BowlingLaneMap({ onSeatSelect }: BowlingLaneMapProps) {
  const [selectedLane, setSelectedLane] = useState<string | null>(null);

  // Generate bowling lanes
  const lanes = Array.from({ length: 12 }, (_, i) => ({
    id: `lane-${i + 1}`,
    number: i + 1,
    status: ['available', 'occupied', 'reserved', 'maintenance'][Math.floor(Math.random() * 4)],
    capacity: 6,
    currentOccupancy: Math.floor(Math.random() * 7),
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

  const handleLaneClick = (laneId: string) => {
    setSelectedLane(laneId);
    onSeatSelect(laneId);
  };

  return (
    <div className="h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Bowling className="w-5 h-5 text-primary-500" />
        Bowling Lanes
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {lanes.map(lane => (
          <div
            key={lane.id}
            onClick={() => lane.status === 'available' && handleLaneClick(lane.id)}
            className={`relative bg-white border ${
              selectedLane === lane.id 
                ? 'border-primary-500 ring-2 ring-primary-200' 
                : 'border-gray-200'
            } rounded-lg p-4 ${
              lane.status === 'available' ? 'cursor-pointer hover:shadow-md' : 'opacity-80'
            } transition-all`}
          >
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-full ${getStatusColor(lane.status)}`}></div>
              <span className="text-xs text-gray-500 capitalize">{lane.status}</span>
            </div>
            
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                <Bowling className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Lane {lane.number}</h4>
                <p className="text-xs text-gray-500">Standard Lane</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>Capacity:</span>
                </div>
                <span className="font-medium text-gray-800">{lane.currentOccupancy}/{lane.capacity}</span>
              </div>
              
              {lane.status === 'occupied' && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Remaining:</span>
                  </div>
                  <span className="font-medium text-gray-800">{Math.floor(lane.timeRemaining / 60)}h {lane.timeRemaining % 60}m</span>
                </div>
              )}
              
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    lane.status === 'available' ? 'bg-success-500' : 
                    lane.status === 'occupied' ? 'bg-danger-500' : 
                    lane.status === 'reserved' ? 'bg-warning-500' : 'bg-gray-300'
                  }`}
                  style={{ width: `${(lane.currentOccupancy / lane.capacity) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}