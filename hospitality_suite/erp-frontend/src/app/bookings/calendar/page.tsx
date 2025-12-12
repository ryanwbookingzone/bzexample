'use client';

/**
 * Calendar View for Bookings
 * Full-screen calendar with booking visualization
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus, Clock, Users, MapPin } from 'lucide-react';

interface Booking {
  id: string;
  title: string;
  customer: string;
  startTime: Date;
  endTime: Date;
  venue: string;
  guests: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  color: string;
}

export default function BookingCalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');

  // Mock bookings - TODO: Fetch from Supabase
  const mockBookings: Booking[] = [
    {
      id: '1',
      title: 'Birthday Party',
      customer: 'John Smith',
      startTime: new Date(2025, 10, 18, 14, 0),
      endTime: new Date(2025, 10, 18, 17, 0),
      venue: 'Party Room A',
      guests: 20,
      status: 'confirmed',
      color: 'bg-blue-500'
    },
    {
      id: '2',
      title: 'Corporate Event',
      customer: 'ABC Corp',
      startTime: new Date(2025, 10, 19, 18, 0),
      endTime: new Date(2025, 10, 19, 22, 0),
      venue: 'Main Hall',
      guests: 50,
      status: 'confirmed',
      color: 'bg-purple-500'
    },
    {
      id: '3',
      title: 'Bowling League',
      customer: 'Strike Team',
      startTime: new Date(2025, 10, 20, 19, 0),
      endTime: new Date(2025, 10, 20, 21, 0),
      venue: 'Lanes 1-6',
      guests: 24,
      status: 'confirmed',
      color: 'bg-green-500'
    }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getBookingsForDate = (date: Date): Booking[] => {
    return mockBookings.filter(booking => {
      const bookingDate = booking.startTime;
      return bookingDate.getDate() === date.getDate() &&
             bookingDate.getMonth() === date.getMonth() &&
             bookingDate.getFullYear() === date.getFullYear();
    });
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const today = new Date();
  const isToday = (day: number) => {
    return day === today.getDate() &&
           month === today.getMonth() &&
           year === today.getFullYear();
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <CalendarIcon size={32} className="text-purple-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Booking Calendar</h1>
              <p className="text-gray-600">Visual overview of all bookings</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
            <Plus size={20} />
            New Booking
          </button>
        </div>

        {/* Calendar Controls */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-2xl font-bold text-gray-900">
                {monthNames[month]} {year}
              </h2>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
              <button
                onClick={() => setCurrentDate(new Date())}
                className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Today
              </button>
            </div>

            <div className="flex gap-2">
              {(['month', 'week', 'day'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-4 py-2 rounded-lg transition-colors capitalize ${
                    view === v
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-px bg-gray-200">
            {dayNames.map(day => (
              <div key={day} className="bg-gray-50 p-3 text-center font-semibold text-gray-700">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-px bg-gray-200">
            {/* Empty cells for days before month starts */}
            {Array.from({ length: startingDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} className="bg-gray-50 h-32"></div>
            ))}

            {/* Days of the month */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const date = new Date(year, month, day);
              const bookings = getBookingsForDate(date);
              const isTodayDate = isToday(day);

              return (
                <div
                  key={day}
                  className={`bg-white h-32 p-2 relative overflow-hidden hover:bg-gray-50 transition-colors ${
                    isTodayDate ? 'ring-2 ring-purple-600' : ''
                  }`}
                >
                  <div className={`text-sm font-medium mb-2 ${
                    isTodayDate ? 'text-purple-600 font-bold' : 'text-gray-700'
                  }`}>
                    {day}
                  </div>
                  
                  {/* Bookings */}
                  <div className="space-y-1">
                    {bookings.slice(0, 3).map(booking => (
                      <div
                        key={booking.id}
                        className={`${booking.color} text-white text-xs px-2 py-1 rounded truncate`}
                        title={`${booking.title} - ${booking.customer}`}
                      >
                        <div className="flex items-center gap-1">
                          <Clock size={10} />
                          <span>{booking.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="truncate font-medium">{booking.title}</div>
                      </div>
                    ))}
                    {bookings.length > 3 && (
                      <div className="text-xs text-gray-500 pl-2">
                        +{bookings.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Bookings Sidebar */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming Bookings</h3>
          <div className="space-y-3">
            {mockBookings.slice(0, 5).map(booking => (
              <div key={booking.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className={`w-1 h-full ${booking.color} rounded-full`}></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{booking.title}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{booking.customer}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {booking.startTime.toLocaleDateString()} {booking.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {booking.guests} guests
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {booking.venue}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
