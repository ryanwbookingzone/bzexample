"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Users, DollarSign } from "lucide-react";

interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  customerName: string;
  guestCount: number;
  totalAmount: number;
  resource: string;
  status: "CONFIRMED" | "PENDING" | "CHECKED_IN" | "COMPLETED" | "CANCELLED";
  color: string;
}

interface BookingCalendarProps {
  onEventClick?: (event: CalendarEvent) => void;
  onTimeSlotClick?: (date: Date, hour: number) => void;
}

export function BookingCalendar({ onEventClick, onTimeSlotClick }: BookingCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"week" | "day">("week");

  // Sample events
  const events: CalendarEvent[] = [
    {
      id: "BK001",
      title: "Birthday Party - Lane 5",
      startTime: "2025-01-20T14:00:00",
      endTime: "2025-01-20T16:00:00",
      customerName: "John Smith",
      guestCount: 15,
      totalAmount: 450,
      resource: "Lane 5",
      status: "CONFIRMED",
      color: "#10B981",
    },
    {
      id: "BK002",
      title: "Corporate Event - VIP Room",
      startTime: "2025-01-20T18:00:00",
      endTime: "2025-01-20T21:00:00",
      customerName: "ABC Corp",
      guestCount: 30,
      totalAmount: 1200,
      resource: "VIP Room",
      status: "CONFIRMED",
      color: "#3B82F6",
    },
  ];

  const hours = Array.from({ length: 15 }, (_, i) => i + 9); // 9 AM to 11 PM
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() - date.getDay() + i);
    return date;
  });

  const goToPreviousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const formatTime = (hour: number) => {
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:00 ${ampm}`;
  };

  const getEventPosition = (event: CalendarEvent, dayIndex: number) => {
    const eventDate = new Date(event.startTime);
    const eventDay = eventDate.getDay();

    if (eventDay !== dayIndex) return null;

    const startHour = eventDate.getHours();
    const startMinute = eventDate.getMinutes();
    const endTime = new Date(event.endTime);
    const endHour = endTime.getHours();
    const endMinute = endTime.getMinutes();

    const top = ((startHour - 9) + startMinute / 60) * 80; // 80px per hour
    const duration = (endHour - startHour) + (endMinute - startMinute) / 60;
    const height = duration * 80;

    return { top, height };
  };

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousWeek}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goToNextWeek}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={goToToday}
                className="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50"
              >
                Today
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
            >
              <option value="week">Week View</option>
              <option value="day">Day View</option>
            </select>
            <button className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
              + New Booking
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="overflow-auto">
        <div className="min-w-[900px]">
          {/* Days Header */}
          <div className="grid grid-cols-8 border-b border-gray-200 bg-gray-50">
            <div className="p-2 text-sm font-medium text-gray-500 border-r border-gray-200">
              Time
            </div>
            {days.map((day, index) => {
              const isToday = day.toDateString() === new Date().toDateString();
              return (
                <div
                  key={index}
                  className={`p-2 text-center border-r border-gray-200 ${
                    isToday ? "bg-indigo-50" : ""
                  }`}
                >
                  <div className="text-xs font-medium text-gray-500">
                    {day.toLocaleDateString("en-US", { weekday: "short" })}
                  </div>
                  <div
                    className={`text-lg font-semibold ${
                      isToday ? "text-indigo-600" : "text-gray-900"
                    }`}
                  >
                    {day.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time Slots */}
          <div className="grid grid-cols-8 relative">
            {/* Hour Labels */}
            <div className="border-r border-gray-200">
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="h-20 border-b border-gray-200 p-2 text-xs text-gray-500"
                >
                  {formatTime(hour)}
                </div>
              ))}
            </div>

            {/* Day Columns */}
            {days.map((day, dayIndex) => (
              <div key={dayIndex} className="relative border-r border-gray-200">
                {/* Time Slots */}
                {hours.map((hour) => (
                  <div
                    key={`${dayIndex}-${hour}`}
                    onClick={() => onTimeSlotClick?.(day, hour)}
                    className="h-20 border-b border-gray-200 hover:bg-indigo-50 cursor-pointer transition-colors"
                  />
                ))}

                {/* Events */}
                {events.map((event) => {
                  const position = getEventPosition(event, day.getDay());
                  if (!position) return null;

                  return (
                    <div
                      key={event.id}
                      onClick={() => onEventClick?.(event)}
                      style={{
                        top: `${position.top}px`,
                        height: `${position.height}px`,
                        backgroundColor: event.color,
                      }}
                      className="absolute left-1 right-1 rounded-lg p-2 text-white cursor-pointer overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="text-xs font-semibold truncate">{event.title}</div>
                      <div className="text-xs opacity-90 truncate">{event.customerName}</div>
                      <div className="flex items-center gap-2 mt-1 text-xs">
                        <Users className="w-3 h-3" />
                        <span>{event.guestCount}</span>
                        <DollarSign className="w-3 h-3 ml-1" />
                        <span>${event.totalAmount}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="p-4 border-t border-gray-200 flex items-center gap-4 text-sm">
        <span className="text-gray-600 font-medium">Status:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-700">Confirmed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-gray-700">Checked In</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span className="text-gray-700">Pending</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-500"></div>
          <span className="text-gray-700">Completed</span>
        </div>
      </div>
    </div>
  );
}

