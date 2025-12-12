'use client';

import React, { useState } from 'react';
import { X, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

interface DatePickerModalProps {
  onClose: () => void;
}

export default function DatePickerModal({ onClose }: DatePickerModalProps) {
  const { dateRange, setDateRange } = useExperienceBuilderStore();
  const [currentMonth, setCurrentMonth] = useState(new Date(dateRange.startDate));
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [tempStartDate, setTempStartDate] = useState(new Date(dateRange.startDate));
  const [tempEndDate, setTempEndDate] = useState(new Date(dateRange.endDate));
  
  // Get week dates for quick selection
  const getWeekDates = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday
    
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };
  
  // Get calendar dates for current month
  const getCalendarDates = (month: Date) => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    
    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    
    const startPadding = firstDay.getDay();
    const dates = [];
    
    // Add padding from previous month
    for (let i = startPadding - 1; i >= 0; i--) {
      const date = new Date(year, monthIndex, -i);
      dates.push({ date, isCurrentMonth: false });
    }
    
    // Add current month dates
    for (let i = 1; i <= lastDay.getDate(); i++) {
      dates.push({ date: new Date(year, monthIndex, i), isCurrentMonth: true });
    }
    
    // Add padding to next month
    const remaining = 42 - dates.length; // 6 rows of 7 days
    for (let i = 1; i <= remaining; i++) {
      dates.push({ date: new Date(year, monthIndex + 1, i), isCurrentMonth: false });
    }
    
    return dates;
  };
  
  const weekDates = getWeekDates();
  const calendarDates = getCalendarDates(currentMonth);
  
  const handleDateClick = (date: Date) => {
    if (!tempStartDate || (tempStartDate && tempEndDate)) {
      // Start new selection
      setTempStartDate(date);
      setTempEndDate(date);
    } else if (date < tempStartDate) {
      // Clicked before start, make it new start
      setTempStartDate(date);
    } else {
      // Set as end date
      setTempEndDate(date);
    }
  };
  
  const isInRange = (date: Date) => {
    if (!tempStartDate || !tempEndDate) return false;
    const time = date.getTime();
    return time >= tempStartDate.getTime() && time <= tempEndDate.getTime();
  };
  
  const isStartDate = (date: Date) => {
    return tempStartDate && date.toDateString() === tempStartDate.toDateString();
  };
  
  const isEndDate = (date: Date) => {
    return tempEndDate && date.toDateString() === tempEndDate.toDateString();
  };
  
  const handleApply = () => {
    setDateRange({
      startDate: tempStartDate,
      endDate: tempEndDate,
    });
    onClose();
  };
  
  const handleMonthChange = (offset: number) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + offset);
    setCurrentMonth(newMonth);
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Select Dates</h2>
              <p className="text-sm text-white/90">Choose your visit dates</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          {/* Current Week Quick Select */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Select - This Week</h3>
            <div className="grid grid-cols-7 gap-2">
              {weekDates.map((date, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setTempStartDate(date);
                    setTempEndDate(date);
                  }}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    isStartDate(date) || isEndDate(date)
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 bg-white'
                  }`}
                >
                  <div className="text-xs text-gray-500 font-medium">
                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    {date.getDate()}
                  </div>
                  <div className="text-xs text-gray-500">
                    {date.toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Month Selector */}
          <div className="mb-4 flex items-center justify-between">
            <button
              onClick={() => handleMonthChange(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button
              onClick={() => setShowMonthPicker(!showMonthPicker)}
              className="text-lg font-bold text-gray-900 hover:text-purple-600 transition-colors"
            >
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </button>
            
            <button
              onClick={() => handleMonthChange(1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          
          {/* Month Picker Grid */}
          {showMonthPicker && (
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 12 }).map((_, i) => {
                  const monthDate = new Date(currentMonth.getFullYear(), i, 1);
                  const isCurrentDisplayMonth = i === currentMonth.getMonth();
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        setCurrentMonth(monthDate);
                        setShowMonthPicker(false);
                      }}
                      className={`p-3 rounded-lg font-medium transition-all ${
                        isCurrentDisplayMonth
                          ? 'bg-purple-600 text-white'
                          : 'bg-white hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {monthDate.toLocaleDateString('en-US', { month: 'short' })}
                    </button>
                  );
                })}
              </div>
              
              {/* Next Month Quick Access */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-2">Jump to:</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      const nextMonth = new Date();
                      nextMonth.setMonth(nextMonth.getMonth() + 1);
                      setCurrentMonth(nextMonth);
                      setShowMonthPicker(false);
                    }}
                    className="px-3 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                  >
                    Next Month
                  </button>
                  <button
                    onClick={() => {
                      setCurrentMonth(new Date());
                      setShowMonthPicker(false);
                    }}
                    className="px-3 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                  >
                    This Month
                  </button>
                </div>
              </div>
            </div>
          )}
          
          {/* Calendar Grid */}
          <div className="mb-4">
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-semibold text-gray-500 p-2">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Dates */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDates.map(({ date, isCurrentMonth }, index) => {
                const isToday = date.toDateString() === new Date().toDateString();
                const inRange = isInRange(date);
                const isStart = isStartDate(date);
                const isEnd = isEndDate(date);
                
                return (
                  <button
                    key={index}
                    onClick={() => handleDateClick(date)}
                    disabled={!isCurrentMonth}
                    className={`p-3 rounded-lg text-sm font-medium transition-all ${
                      !isCurrentMonth
                        ? 'text-gray-300 cursor-not-allowed'
                        : isStart || isEnd
                        ? 'bg-purple-600 text-white shadow-lg scale-105'
                        : inRange
                        ? 'bg-purple-100 text-purple-900'
                        : isToday
                        ? 'bg-blue-100 text-blue-900 border-2 border-blue-400'
                        : 'bg-white hover:bg-gray-100 text-gray-900'
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Selected Range Display */}
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 mb-1">Selected Range</div>
                <div className="font-bold text-gray-900">
                  {tempStartDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  {' → '}
                  {tempEndDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 mb-1">Duration</div>
                <div className="font-bold text-purple-600">
                  {Math.ceil((tempEndDate.getTime() - tempStartDate.getTime()) / (1000 * 60 * 60 * 24)) + 1} days
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            Apply Dates
          </button>
        </div>
      </div>
    </div>
  );
}

