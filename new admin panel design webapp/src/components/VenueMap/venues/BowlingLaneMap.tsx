import React, { useState } from 'react';
import { Scaling as Bowling, Users, Clock, ChevronDown, Filter, Search, User, Phone } from 'lucide-react';

interface BowlingLaneMapProps {
  onVenueSelect: (venueId: string) => void;
}

export default function BowlingLaneMap({ onVenueSelect }: BowlingLaneMapProps) {
  const [selectedLane, setSelectedLane] = useState<string | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [expandedLanes, setExpandedLanes] = useState<Record<string, boolean>>({});

  // Generate time slots
  const timeSlots = Array.from({ length: 12 }, (_, i) => {
    const hour = i + 10; // Start at 10 AM
    return {
      id: `slot-${i}`,
      time: hour > 12 ? `${hour - 12}:00 PM` : `${hour}:00 AM`,
      available: Math.random() > 0.3 // Randomly set availability for demo
    };
  });

  // Generate customer data
  const customers = [
    { name: 'John Smith', phone: '(555) 123-4567', partySize: 4, membershipLevel: 'gold' },
    { name: 'Emily Davis', phone: '(555) 987-6543', partySize: 6, membershipLevel: 'platinum' },
    { name: 'Michael Johnson', phone: '(555) 234-5678', partySize: 2, membershipLevel: 'silver' },
    { name: 'Sarah Wilson', phone: '(555) 876-5432', partySize: 5, membershipLevel: 'standard' },
    { name: 'Robert Brown', phone: '(555) 345-6789', partySize: 3, membershipLevel: 'gold' }
  ];

  // Generate bowling lanes
  const lanes = Array.from({ length: 12 }, (_, i) => ({
    id: `lane-${i + 1}`,
    number: i + 1,
    type: i < 8 ? 'standard' : 'premium',
    capacity: 6,
    currentOccupancy: Math.floor(Math.random() * 7),
    // Generate random availability for each time slot
    availability: timeSlots.map(slot => {
      const status = ['available', 'occupied', 'reserved', 'maintenance'][Math.floor(Math.random() * 4)];
      const customer = status === 'occupied' || status === 'reserved' 
        ? customers[Math.floor(Math.random() * customers.length)] 
        : null;
      
      return {
        timeSlotId: slot.id,
        status,
        customer,
        timeRemaining: Math.floor(Math.random() * 120)
      };
    })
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

  const getMembershipColor = (level: string) => {
    switch (level) {
      case 'platinum':
        return 'bg-secondary-500 text-white';
      case 'gold':
        return 'bg-warning-500 text-white';
      case 'silver':
        return 'bg-gray-400 text-white';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  };

  const handleLaneClick = (laneId: string) => {
    setSelectedLane(laneId);
    onVenueSelect(laneId);
  };

  const toggleLaneExpand = (laneId: string) => {
    setExpandedLanes(prev => ({
      ...prev,
      [laneId]: !prev[laneId]
    }));
  };

  const getLaneAvailabilityForTimeSlot = (laneId: string, timeSlotId: string) => {
    const lane = lanes.find(l => l.id === laneId);
    if (!lane) return null;
    
    return lane.availability.find(a => a.timeSlotId === timeSlotId) || null;
  };

  return (
    <div className="h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Bowling className="w-5 h-5 text-primary-500" />
        Bowling Lanes
      </h3>
      
      {/* Time slots selector */}
      <div className="mb-4 overflow-x-auto">
        <div className="flex gap-2 pb-2">
          {timeSlots.map(slot => (
            <button
              key={slot.id}
              onClick={() => setSelectedTimeSlot(slot.time)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                selectedTimeSlot === slot.time
                  ? 'bg-primary-500 text-white'
                  : slot.available
                    ? 'bg-white border border-gray-200 text-gray-700 hover:border-primary-300'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              disabled={!slot.available}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </div>
      
      {/* Gantt chart style layout */}
      <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
        {/* Header row with time slots */}
        <div className="grid" style={{ 
          gridTemplateColumns: `minmax(200px, auto) repeat(${timeSlots.length}, minmax(100px, 1fr))` 
        }}>
          {/* Empty cell for lane names column */}
          <div className="sticky left-0 z-10 bg-white border-b border-r border-gray-200 p-3 font-medium text-gray-700">
            Lane
          </div>
          
          {/* Time slot headers */}
          {timeSlots.map(slot => (
            <div key={slot.id} className="sticky top-0 z-10 bg-white border-b border-r border-gray-200 p-3 font-medium text-gray-700 text-center">
              {slot.time}
            </div>
          ))}
          
          {/* Lane rows */}
          {lanes.map(lane => (
            <React.Fragment key={lane.id}>
              {/* Lane name cell */}
              <div 
                className="sticky left-0 z-10 bg-white border-b border-r border-gray-200 p-3 font-medium text-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                onClick={() => toggleLaneExpand(lane.id)}
              >
                <div className="flex items-center gap-2">
                  <Bowling className="w-4 h-4 text-primary-500" />
                  <span>Lane {lane.number}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 capitalize">
                    {lane.type}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedLanes[lane.id] ? 'transform rotate-180' : ''}`} />
              </div>
              
              {/* Time slot cells */}
              {timeSlots.map(slot => {
                const availability = getLaneAvailabilityForTimeSlot(lane.id, slot.id);
                return (
                  <div 
                    key={`${lane.id}-${slot.id}`} 
                    className="border-b border-r border-gray-200 p-2 hover:bg-gray-50 transition-colors"
                    onClick={() => availability?.status === 'available' && handleLaneClick(lane.id)}
                  >
                    {availability && (
                      <div className={`h-full rounded-lg border ${
                        availability.status === 'available' ? 'border-success-200 bg-success-50' : 
                        availability.status === 'occupied' ? 'border-danger-200 bg-danger-50' : 
                        availability.status === 'reserved' ? 'border-warning-200 bg-warning-50' : 
                        'border-gray-200 bg-gray-50'
                      } p-2 ${availability.status === 'available' ? 'cursor-pointer' : ''}`}>
                        {availability.status === 'available' ? (
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-success-500"></div>
                              <span className="text-xs font-medium text-success-700">Available</span>
                            </div>
                          </div>
                        ) : availability.status === 'maintenance' ? (
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                              <span className="text-xs font-medium text-gray-700">Maintenance</span>
                            </div>
                          </div>
                        ) : (
                          // Customer info for occupied or reserved
                          <>
                            {availability.customer && (
                              <div className="flex flex-col">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1">
                                    <div className={`w-2 h-2 rounded-full ${getStatusColor(availability.status)}`}></div>
                                    <span className="text-xs font-medium capitalize">
                                      {availability.status === 'occupied' ? 'In Use' : 'Reserved'}
                                    </span>
                                  </div>
                                  <span className={`text-xs px-1.5 py-0.5 rounded-sm ${getMembershipColor(availability.customer.membershipLevel)}`}>
                                    {availability.customer.membershipLevel.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                
                                <div className="mt-1 text-xs font-medium">
                                  {availability.customer.name}
                                </div>
                                
                                {expandedLanes[lane.id] && (
                                  <>
                                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                                      <Phone className="w-3 h-3" />
                                      <span>{availability.customer.phone}</span>
                                    </div>
                                    <div className="flex items-center justify-between mt-1 text-xs">
                                      <span className="text-gray-600">Party Size:</span>
                                      <span className="font-medium">{availability.customer.partySize}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs mt-1">
                                      <span className="text-gray-600">Remaining:</span>
                                      <span className="font-medium">{Math.floor(availability.timeRemaining / 60)}h {availability.timeRemaining % 60}m</span>
                                    </div>
                                  </>
                                )}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      {/* Lane details cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lanes.map(lane => {
          // Find current occupancy info
          const currentTimeSlot = timeSlots[new Date().getHours() - 10]; // Approximate current time slot
          const currentAvailability = currentTimeSlot ? 
            getLaneAvailabilityForTimeSlot(lane.id, currentTimeSlot.id) : null;
          
          return (
            <div
              key={lane.id}
              onClick={() => handleLaneClick(lane.id)}
              className={`relative bg-white border ${
                selectedLane === lane.id 
                  ? 'border-primary-500 ring-2 ring-primary-200' 
                  : 'border-gray-200'
              } rounded-lg p-4 cursor-pointer hover:shadow-md transition-all`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                  <Bowling className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Lane {lane.number}</h4>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500 capitalize">{lane.type} Lane</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {lane.capacity} people
                    </span>
                  </div>
                </div>
                {currentAvailability && currentAvailability.status !== 'available' && currentAvailability.status !== 'maintenance' && (
                  <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ${getStatusColor(currentAvailability.status)}`}></div>
                )}
              </div>
              
              <div className="space-y-2">
                {currentAvailability && currentAvailability.customer && (
                  <div className="bg-gray-50 p-2 rounded-lg mb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium">{currentAvailability.customer.name}</span>
                      </div>
                      <span className={`text-xs px-1.5 py-0.5 rounded-sm ${getMembershipColor(currentAvailability.customer.membershipLevel)}`}>
                        {currentAvailability.customer.membershipLevel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                      <Phone className="w-3 h-3" />
                      <span>{currentAvailability.customer.phone}</span>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Current Occupancy:</span>
                  </div>
                  <span className="font-medium text-gray-800">{lane.currentOccupancy}/{lane.capacity}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Next Available:</span>
                  </div>
                  <span className="font-medium text-gray-800">
                    {timeSlots.find(slot => 
                      lane.availability.find(a => a.timeSlotId === slot.id && a.status === 'available')
                    )?.time || 'No availability today'}
                  </span>
                </div>
                
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full"
                    style={{ width: `${(lane.currentOccupancy / lane.capacity) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}