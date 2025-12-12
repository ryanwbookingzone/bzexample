import React, { useState } from 'react';
import { Axe, Users, Clock, ChevronDown, User, Phone } from 'lucide-react';

interface AxeThrowingMapProps {
  onVenueSelect: (venueId: string) => void;
}

export default function AxeThrowingMap({ onVenueSelect }: AxeThrowingMapProps) {
  const [selectedBay, setSelectedBay] = useState<string | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [expandedBays, setExpandedBays] = useState<Record<string, boolean>>({});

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
    { name: 'Jane Smith', phone: '(555) 123-4567', partySize: 3, membershipLevel: 'platinum' },
    { name: 'David Wilson', phone: '(555) 987-6543', partySize: 4, membershipLevel: 'gold' },
    { name: 'Lisa Johnson', phone: '(555) 234-5678', partySize: 2, membershipLevel: 'silver' },
    { name: 'Mark Thompson', phone: '(555) 876-5432', partySize: 4, membershipLevel: 'standard' },
    { name: 'Amanda Garcia', phone: '(555) 345-6789', partySize: 2, membershipLevel: 'gold' }
  ];

  // Generate axe throwing bays
  const bays = Array.from({ length: 8 }, (_, i) => ({
    id: `bay-${i + 1}`,
    number: i + 1,
    type: i < 5 ? 'standard' : 'premium',
    capacity: 4,
    currentOccupancy: Math.floor(Math.random() * 5),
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

  const handleBayClick = (bayId: string) => {
    setSelectedBay(bayId);
    onVenueSelect(bayId);
  };

  const toggleBayExpand = (bayId: string) => {
    setExpandedBays(prev => ({
      ...prev,
      [bayId]: !prev[bayId]
    }));
  };

  const getBayAvailabilityForTimeSlot = (bayId: string, timeSlotId: string) => {
    const bay = bays.find(b => b.id === bayId);
    if (!bay) return null;
    
    return bay.availability.find(a => a.timeSlotId === timeSlotId) || null;
  };

  return (
    <div className="h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Axe className="w-5 h-5 text-primary-500" />
        Axe Throwing Bays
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
          {/* Empty cell for bay names column */}
          <div className="sticky left-0 z-10 bg-white border-b border-r border-gray-200 p-3 font-medium text-gray-700">
            Bay
          </div>
          
          {/* Time slot headers */}
          {timeSlots.map(slot => (
            <div key={slot.id} className="sticky top-0 z-10 bg-white border-b border-r border-gray-200 p-3 font-medium text-gray-700 text-center">
              {slot.time}
            </div>
          ))}
          
          {/* Bay rows */}
          {bays.map(bay => (
            <React.Fragment key={bay.id}>
              {/* Bay name cell */}
              <div 
                className="sticky left-0 z-10 bg-white border-b border-r border-gray-200 p-3 font-medium text-gray-800 flex items-center justify-between cursor-pointer hover:bg-gray-50"
                onClick={() => toggleBayExpand(bay.id)}
              >
                <div className="flex items-center gap-2">
                  <Axe className="w-4 h-4 text-warning-500" />
                  <span>Bay {bay.number}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 capitalize">
                    {bay.type}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedBays[bay.id] ? 'transform rotate-180' : ''}`} />
              </div>
              
              {/* Time slot cells */}
              {timeSlots.map(slot => {
                const availability = getBayAvailabilityForTimeSlot(bay.id, slot.id);
                return (
                  <div 
                    key={`${bay.id}-${slot.id}`} 
                    className="border-b border-r border-gray-200 p-2 hover:bg-gray-50 transition-colors"
                    onClick={() => availability?.status === 'available' && handleBayClick(bay.id)}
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
                                
                                {expandedBays[bay.id] && (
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
      
      {/* Bay details cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {bays.map(bay => {
          // Find current occupancy info
          const currentTimeSlot = timeSlots[new Date().getHours() - 10]; // Approximate current time slot
          const currentAvailability = currentTimeSlot ? 
            getBayAvailabilityForTimeSlot(bay.id, currentTimeSlot.id) : null;
          
          return (
            <div
              key={bay.id}
              onClick={() => handleBayClick(bay.id)}
              className={`relative bg-white border ${
                selectedBay === bay.id 
                  ? 'border-primary-500 ring-2 ring-primary-200' 
                  : 'border-gray-200'
              } rounded-lg p-4 cursor-pointer hover:shadow-md transition-all`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center text-warning-600">
                  <Axe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Bay {bay.number}</h4>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500 capitalize">{bay.type} Target</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                      {bay.capacity} people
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
                  <span className="font-medium text-gray-800">{bay.currentOccupancy}/{bay.capacity}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>Next Available:</span>
                  </div>
                  <span className="font-medium text-gray-800">
                    {timeSlots.find(slot => 
                      bay.availability.find(a => a.timeSlotId === slot.id && a.status === 'available')
                    )?.time || 'No availability today'}
                  </span>
                </div>
                
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-warning-500 rounded-full"
                    style={{ width: `${(bay.currentOccupancy / bay.capacity) * 100}%` }}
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