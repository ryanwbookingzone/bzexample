'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Sparkles, MapPin, Users, DollarSign, Info, Star, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import type { BookingData } from './BookingWizard';
import { DualMonthCalendar } from './DualMonthCalendar';

// Lane types with pricing
interface LaneDetails {
  id: string;
  number: number;
  name: string;
  type: 'vip' | 'premium' | 'standard';
  pricePerHour: number;
  status: 'available' | 'booked' | 'maintenance';
  features: string[];
  position: { row: number; col: number };
}

export function Step3DateTime({
  data,
  onUpdate,
}: {
  data: BookingData;
  onUpdate: (updates: Partial<BookingData>) => void;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    data.datetime.date ? new Date(data.datetime.date) : null
  );
  const [selectedTime, setSelectedTime] = useState(data.datetime.startTime);
  const [selectedResource, setSelectedResource] = useState(data.datetime.resource);
  const [hoveredLane, setHoveredLane] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);

  // Mock bowling lanes with pricing tiers (replace with real API call)
  const lanes: LaneDetails[] = [
    // VIP Lanes (1-2)
    { id: 'lane-1', number: 1, name: 'VIP Lane 1', type: 'vip', pricePerHour: 85, status: 'available', features: ['Premium Seating', 'Bottle Service', 'Private Area', 'Waitstaff'], position: { row: 0, col: 0 } },
    { id: 'lane-2', number: 2, name: 'VIP Lane 2', type: 'vip', pricePerHour: 85, status: 'available', features: ['Premium Seating', 'Bottle Service', 'Private Area', 'Waitstaff'], position: { row: 0, col: 1 } },
    
    // Premium Lanes (3-6)
    { id: 'lane-3', number: 3, name: 'Premium Lane 3', type: 'premium', pricePerHour: 55, status: 'available', features: ['Deluxe Seating', 'Food Service', 'HD Screens'], position: { row: 1, col: 0 } },
    { id: 'lane-4', number: 4, name: 'Premium Lane 4', type: 'premium', pricePerHour: 55, status: 'booked', features: ['Deluxe Seating', 'Food Service', 'HD Screens'], position: { row: 1, col: 1 } },
    { id: 'lane-5', number: 5, name: 'Premium Lane 5', type: 'premium', pricePerHour: 55, status: 'available', features: ['Deluxe Seating', 'Food Service', 'HD Screens'], position: { row: 1, col: 2 } },
    { id: 'lane-6', number: 6, name: 'Premium Lane 6', type: 'premium', pricePerHour: 55, status: 'available', features: ['Deluxe Seating', 'Food Service', 'HD Screens'], position: { row: 1, col: 3 } },
    
    // Standard Lanes (7-12)
    { id: 'lane-7', number: 7, name: 'Lane 7', type: 'standard', pricePerHour: 35, status: 'available', features: ['Standard Seating', 'Scoring System'], position: { row: 2, col: 0 } },
    { id: 'lane-8', number: 8, name: 'Lane 8', type: 'standard', pricePerHour: 35, status: 'available', features: ['Standard Seating', 'Scoring System'], position: { row: 2, col: 1 } },
    { id: 'lane-9', number: 9, name: 'Lane 9', type: 'standard', pricePerHour: 35, status: 'booked', features: ['Standard Seating', 'Scoring System'], position: { row: 2, col: 2 } },
    { id: 'lane-10', number: 10, name: 'Lane 10', type: 'standard', pricePerHour: 35, status: 'available', features: ['Standard Seating', 'Scoring System'], position: { row: 2, col: 3 } },
    { id: 'lane-11', number: 11, name: 'Lane 11', type: 'standard', pricePerHour: 35, status: 'available', features: ['Standard Seating', 'Scoring System'], position: { row: 3, col: 0 } },
    { id: 'lane-12', number: 12, name: 'Lane 12', type: 'standard', pricePerHour: 35, status: 'maintenance', features: ['Standard Seating', 'Scoring System'], position: { row: 3, col: 1 } },
  ];

  // Time slots (every hour from 10am to 10pm)
  const timeSlots = [];
  for (let hour = 10; hour <= 22; hour++) {
    const time = `${String(hour).padStart(2, '0')}:00`;
    timeSlots.push(time);
  }

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
    onUpdate({
      datetime: {
        ...data.datetime,
        date: format(date, 'yyyy-MM-dd'),
      },
    });
  };

  const handleTimeChange = (time: string) => {
    setSelectedTime(time);
    onUpdate({
      datetime: {
        ...data.datetime,
        startTime: time,
      },
    });
  };

  const handleLaneSelect = (lane: LaneDetails) => {
    if (lane.status !== 'available') return;
    
    setSelectedResource({
      id: lane.id,
      name: lane.name,
      type: `Bowling Lane (${lane.type.toUpperCase()})`,
    });
    onUpdate({
      datetime: {
        ...data.datetime,
        resource: {
          id: lane.id,
          name: lane.name,
          type: `Bowling Lane (${lane.type.toUpperCase()})`,
        },
      },
    });
  };

  const getLaneColor = (lane: LaneDetails) => {
    if (selectedResource?.id === lane.id) return 'bg-purple-600 border-purple-500 shadow-xl shadow-purple-500/30 ring-2 ring-purple-400';
    if (lane.status === 'booked') return 'bg-red-50 border-red-200 cursor-not-allowed opacity-50';
    if (lane.status === 'maintenance') return 'bg-gray-100 border-gray-300 cursor-not-allowed opacity-40';
    if (lane.type === 'vip') return 'bg-gradient-to-br from-yellow-200 to-amber-300 border-amber-400 hover:shadow-2xl hover:scale-110 hover:border-amber-500';
    if (lane.type === 'premium') return 'bg-gradient-to-br from-blue-200 to-blue-300 border-blue-400 hover:shadow-xl hover:scale-110 hover:border-blue-500';
    return 'bg-gradient-to-br from-gray-50 to-gray-100 border-gray-300 hover:shadow-lg hover:scale-110 hover:border-gray-400';
  };

  const getTypeIcon = (type: string) => {
    if (type === 'vip') return '👑';
    if (type === 'premium') return '⭐';
    return '🎳';
  };

  const selectedLane = lanes.find(l => l.id === selectedResource?.id);
  const totalHours = 2; // Default booking duration
  const estimatedCost = selectedLane ? selectedLane.pricePerHour * totalHours : 0;

  return (
    <div className="space-y-6">
      {/* Compact Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Select Your Lane</h2>
        <p className="text-gray-600">Choose from our VIP, Premium, or Standard lanes</p>
      </div>

      {/* SPLIT SCREEN LAYOUT - Theater/Ticketmaster Style */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* LEFT SIDE: VENUE MAP (66% on desktop) */}
        <div className="xl:col-span-2 space-y-4">
          
          {/* Compact Legend */}
          <div className="flex items-center justify-between bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold text-gray-700">Legend:</span>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-gradient-to-br from-yellow-200 to-amber-300"></div>
                <span className="text-gray-600">VIP $85</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-gradient-to-br from-blue-200 to-blue-300"></div>
                <span className="text-gray-600">Premium $55</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-gray-100 border border-gray-300"></div>
                <span className="text-gray-600">Standard $35</span>
              </div>
            </div>
            <div className="text-xs font-medium text-gray-500">
              {lanes.filter(l => l.status === 'available').length}/{lanes.length} available
            </div>
          </div>

          {/* Venue Map - Bowling Lanes */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-700">
            <div className="mb-5 pb-3 border-b border-slate-700 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-purple-400" />
              <h3 className="text-lg font-bold text-white">Bowling Alley Layout</h3>
            </div>

            {/* Lanes Grid */}
            <div className="space-y-4">
              {/* VIP Section */}
              <div className="bg-gradient-to-r from-yellow-900/20 to-amber-900/20 rounded-xl p-4 border border-amber-500/30">
                <div className="text-xs font-bold text-amber-400 mb-3 flex items-center gap-2 uppercase tracking-wider">
                  <Star className="h-3.5 w-3.5" />
                  VIP Section
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {lanes.filter(l => l.type === 'vip').map(lane => (
                    <button
                      key={lane.id}
                      onClick={() => handleLaneSelect(lane)}
                      onMouseEnter={() => setHoveredLane(lane.id)}
                      onMouseLeave={() => setHoveredLane(null)}
                      disabled={lane.status !== 'available'}
                      className={`
                        relative overflow-hidden rounded-lg border-2 p-4 transition-all duration-200 text-left
                        ${getLaneColor(lane)}
                        ${lane.status === 'available' ? 'cursor-pointer' : 'cursor-not-allowed'}
                      `}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xl font-bold ${selectedResource?.id === lane.id ? 'text-white' : 'text-gray-900'}`}>
                          {getTypeIcon(lane.type)} {lane.number}
                        </span>
                        {selectedResource?.id === lane.id && (
                          <CheckCircle2 className="h-5 w-5 text-white" />
                        )}
                      </div>
                      <div className={`text-sm font-semibold ${selectedResource?.id === lane.id ? 'text-purple-100' : 'text-amber-700'}`}>
                        ${lane.pricePerHour}/hr
                      </div>
                      {lane.status === 'booked' && (
                        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                          BOOKED
                        </div>
                      )}
                      {hoveredLane === lane.id && lane.status === 'available' && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-sm font-bold">
                          Click to Select
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Premium Section */}
              <div className="bg-gradient-to-r from-blue-900/20 to-indigo-900/20 rounded-xl p-4 border border-blue-500/30">
                <div className="text-xs font-bold text-blue-400 mb-3 flex items-center gap-2 uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" />
                  Premium Section
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {lanes.filter(l => l.type === 'premium').map(lane => (
                    <button
                      key={lane.id}
                      onClick={() => handleLaneSelect(lane)}
                      onMouseEnter={() => setHoveredLane(lane.id)}
                      onMouseLeave={() => setHoveredLane(null)}
                      disabled={lane.status !== 'available'}
                      className={`
                        relative overflow-hidden rounded-lg border-2 p-4 transition-all duration-200 text-center
                        ${getLaneColor(lane)}
                        ${lane.status === 'available' ? 'cursor-pointer' : 'cursor-not-allowed'}
                      `}
                    >
                      <div className="mb-1">
                        <span className={`text-xl font-bold ${selectedResource?.id === lane.id ? 'text-white' : 'text-gray-900'}`}>
                          {getTypeIcon(lane.type)} {lane.number}
                        </span>
                      </div>
                      <div className={`text-xs font-semibold ${selectedResource?.id === lane.id ? 'text-purple-100' : 'text-blue-700'}`}>
                        ${lane.pricePerHour}/hr
                      </div>
                      {lane.status === 'booked' && (
                        <div className="absolute top-1 right-1 bg-red-600 text-white text-xs px-1 py-0.5 rounded font-bold">
                          BOOKED
                        </div>
                      )}
                      {selectedResource?.id === lane.id && (
                        <CheckCircle2 className="h-4 w-4 text-white absolute top-1 right-1" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Standard Section */}
              <div className="bg-gradient-to-r from-gray-700/20 to-gray-600/20 rounded-xl p-4 border border-gray-500/30">
                <div className="text-xs font-bold text-gray-300 mb-3 uppercase tracking-wider">Standard Section</div>
                <div className="grid grid-cols-6 gap-2">
                  {lanes.filter(l => l.type === 'standard').map(lane => (
                    <button
                      key={lane.id}
                      onClick={() => handleLaneSelect(lane)}
                      onMouseEnter={() => setHoveredLane(lane.id)}
                      onMouseLeave={() => setHoveredLane(null)}
                      disabled={lane.status !== 'available'}
                      className={`
                        relative overflow-hidden rounded-lg border-2 p-3 transition-all duration-200 text-center
                        ${getLaneColor(lane)}
                        ${lane.status === 'available' ? 'cursor-pointer' : 'cursor-not-allowed'}
                      `}
                    >
                      <div className="mb-1">
                        <span className={`text-lg font-bold ${selectedResource?.id === lane.id ? 'text-white' : 'text-gray-900'}`}>
                          {lane.number}
                        </span>
                      </div>
                      <div className={`text-xs font-semibold ${selectedResource?.id === lane.id ? 'text-purple-100' : 'text-gray-700'}`}>
                        ${lane.pricePerHour}
                      </div>
                      {lane.status === 'booked' && (
                        <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center text-white text-xs font-bold">
                          ✕
                        </div>
                      )}
                      {lane.status === 'maintenance' && (
                        <div className="absolute inset-0 bg-gray-600/80 flex items-center justify-center text-white text-xs font-bold">
                          🔧
                        </div>
                      )}
                      {selectedResource?.id === lane.id && (
                        <CheckCircle2 className="h-3 w-3 text-white absolute top-0.5 right-0.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: BOOKING PANEL (33% on desktop) - Ticketmaster Style */}
        <div className="xl:col-span-1 space-y-4">
          
          {/* Selected Lane Details - Compact */}
          {selectedLane ? (
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-500 ease-out opacity-100">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 text-white">
                <div className="flex items-center gap-2">
                  <div className="text-2xl">{getTypeIcon(selectedLane.type)}</div>
                  <div>
                    <div className="text-xs font-medium opacity-80 uppercase tracking-wide">{selectedLane.type} Lane</div>
                    <div className="text-xl font-bold">Lane {selectedLane.number}</div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 space-y-3">
                {/* Pricing - Compact */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                  <div>
                    <div className="text-xs text-gray-600">Rate</div>
                    <div className="text-2xl font-bold text-purple-600">${selectedLane.pricePerHour}/hr</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-600">2 hours</div>
                    <div className="text-lg font-bold text-gray-900">${estimatedCost}</div>
                  </div>
                </div>

                {/* Features - Compact */}
                <div>
                  <div className="text-xs font-semibold text-gray-700 mb-2">Includes:</div>
                  <ul className="space-y-1">
                    {selectedLane.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-xs text-gray-600">
                        <CheckCircle2 className="h-3 w-3 text-green-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
              <Info className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-blue-900 font-medium">Select a lane to continue</p>
            </div>
          )}

          {/* Date & Time Selection - Compact */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
              <CalendarIcon className="h-4 w-4 text-purple-600" />
              <h3 className="font-bold text-sm text-gray-900">Date & Time</h3>
            </div>

            {/* Compact Date Picker Button */}
            <div>
              <label className="text-xs font-medium text-gray-700 mb-1.5 block">Date</label>
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg hover:border-purple-400 transition-colors text-left flex items-center justify-between text-sm"
              >
                <span className={selectedDate ? 'text-gray-900 font-medium' : 'text-gray-500'}>
                  {selectedDate ? format(selectedDate, 'MMM d, yyyy') : 'Pick a date'}
                </span>
                <CalendarIcon className="h-4 w-4 text-gray-400" />
              </button>
              
              {showCalendar && (
                <div className="absolute z-50 mt-2 bg-white border-2 border-purple-200 rounded-xl p-3 shadow-2xl">
                  <DualMonthCalendar
                    selectedDate={selectedDate}
                    onSelectDate={(date) => {
                      handleDateChange(date);
                      setShowCalendar(false);
                    }}
                  />
                </div>
              )}
            </div>

            {/* Compact Time Selector */}
            {selectedDate && (
              <div className="transition-all duration-500 ease-out opacity-100">
                <label className="text-xs font-medium text-gray-700 mb-1.5 block">Time</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {timeSlots.slice(0, 9).map((time) => {
                    const isSelected = selectedTime === time;
                    const [hour] = time.split(':');
                    const hourNum = parseInt(hour);
                    const displayHour = hourNum > 12 ? hourNum - 12 : hourNum;
                    const period = hourNum >= 12 ? 'PM' : 'AM';
                    
                    return (
                      <button
                        key={time}
                        onClick={() => handleTimeChange(time)}
                        className={`
                          px-2 py-1.5 rounded-md font-semibold text-xs transition-all
                          ${isSelected
                            ? 'bg-purple-600 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                          }
                        `}
                      >
                        {displayHour}{period}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Booking Summary - Compact */}
          {selectedLane && selectedDate && selectedTime && (
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl shadow-xl p-4 text-white transition-all duration-500 ease-out opacity-100">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b border-purple-400">
                <DollarSign className="h-4 w-4" />
                <h3 className="font-bold text-sm">Order Summary</h3>
              </div>
              
              <div className="space-y-2 mb-3 text-xs">
                <div className="flex justify-between">
                  <span className="opacity-80">Lane {selectedLane.number}</span>
                  <span className="font-semibold">${selectedLane.pricePerHour}/hr</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">Duration</span>
                  <span className="font-semibold">2 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-80">{format(selectedDate, 'MMM d')}</span>
                  <span className="font-semibold">
                    {(() => {
                      const [hour] = selectedTime.split(':');
                      const hourNum = parseInt(hour);
                      const displayHour = hourNum > 12 ? hourNum - 12 : hourNum;
                      const period = hourNum >= 12 ? 'PM' : 'AM';
                      return `${displayHour}:00 ${period}`;
                    })()}
                  </span>
                </div>
              </div>
              
              <div className="border-t border-purple-400 pt-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-bold">${estimatedCost}</span>
                </div>
                <div className="text-xs opacity-70 mt-0.5">+ taxes & fees</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

