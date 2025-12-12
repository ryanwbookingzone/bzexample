'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, isBefore, startOfToday } from 'date-fns';

interface DualMonthCalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
}

export function DualMonthCalendar({
  selectedDate,
  onSelectDate,
  minDate = startOfToday(),
  maxDate,
  disabledDates = [],
}: DualMonthCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(selectedDate || new Date());

  const nextMonth = addMonths(currentMonth, 1);

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const isDayDisabled = (date: Date) => {
    if (isBefore(date, minDate)) return true;
    if (maxDate && isBefore(maxDate, date)) return true;
    if (disabledDates.some((d) => isSameDay(d, date))) return true;
    return false;
  };

  const handleDayClick = (date: Date) => {
    if (!isDayDisabled(date)) {
      onSelectDate(date);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Navigation Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevMonth}
            className="p-2 rounded-lg hover:bg-white/80 transition-all duration-200 group shadow-sm"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5 text-purple-600 group-hover:text-purple-700 group-hover:scale-110 transition-transform" />
          </button>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-8">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 text-center">
              {format(currentMonth, 'MMMM yyyy')}
            </h3>
            <h3 className="hidden lg:block text-base sm:text-lg font-bold text-gray-900">
              {format(nextMonth, 'MMMM yyyy')}
            </h3>
          </div>

          <button
            onClick={handleNextMonth}
            className="p-2 rounded-lg hover:bg-white/80 transition-all duration-200 group shadow-sm"
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5 text-purple-600 group-hover:text-purple-700 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      {/* Dual Calendar Grid */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <CalendarMonth
            month={currentMonth}
            selectedDate={selectedDate}
            onDayClick={handleDayClick}
            isDayDisabled={isDayDisabled}
          />
          <div className="hidden lg:block">
            <CalendarMonth
              month={nextMonth}
              selectedDate={selectedDate}
              onDayClick={handleDayClick}
              isDayDisabled={isDayDisabled}
            />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-medium">15</span>
            </div>
            <span className="text-gray-600 font-medium">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg border-2 border-purple-600 flex items-center justify-center">
              <span className="text-purple-600 text-xs font-medium">20</span>
            </div>
            <span className="text-gray-600 font-medium">Today</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
              <span className="text-gray-300 text-xs font-medium">5</span>
            </div>
            <span className="text-gray-600 font-medium">Unavailable</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CalendarMonthProps {
  month: Date;
  selectedDate: Date | null;
  onDayClick: (date: Date) => void;
  isDayDisabled: (date: Date) => boolean;
}

function CalendarMonth({
  month,
  selectedDate,
  onDayClick,
  isDayDisabled,
}: CalendarMonthProps) {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Get the day of week for the first day (0 = Sunday, 1 = Monday, etc.)
  const firstDayOfWeek = monthStart.getDay();

  // Create empty cells for days before the month starts
  const emptyCells = Array(firstDayOfWeek).fill(null);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-3">
      {/* Week day headers */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="h-8 flex items-center justify-center text-xs font-bold text-gray-500 uppercase tracking-wide"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {/* Empty cells for alignment */}
        {emptyCells.map((_, index) => (
          <div key={`empty-${index}`} className="h-10 sm:h-12" />
        ))}

        {/* Actual day cells */}
        {days.map((day) => {
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isTodayDate = isToday(day);
          const isDisabled = isDayDisabled(day);
          const isCurrentMonth = isSameMonth(day, month);

          return (
            <button
              key={day.toISOString()}
              onClick={() => onDayClick(day)}
              disabled={isDisabled}
              className={`
                h-10 sm:h-12 rounded-lg text-sm sm:text-base font-semibold 
                transition-all duration-200 touch-manipulation
                ${!isCurrentMonth ? 'text-gray-300 opacity-40' : ''}
                ${isDisabled
                  ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                  : isSelected
                  ? 'bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-500/40 scale-105 ring-2 ring-purple-400 ring-offset-2'
                  : isTodayDate
                  ? 'border-2 border-purple-600 text-purple-600 hover:bg-purple-50 font-bold'
                  : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600 hover:scale-105'
                }
                ${!isDisabled && !isSelected ? 'active:scale-95' : ''}
              `}
              aria-label={format(day, 'MMMM d, yyyy')}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>
    </div>
  );
}

