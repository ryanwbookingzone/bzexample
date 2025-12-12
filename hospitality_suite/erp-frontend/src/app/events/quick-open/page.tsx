'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Package, Plus, X, CheckCircle2, AlertCircle, Zap } from 'lucide-react';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';
import { usePackageAvailability, type BulkOpenRequest } from '@/lib/hooks/usePackageAvailability';
import { useActivities } from '@/lib/hooks/useActivities';
import toast from 'react-hot-toast';

/**
 * Quick Package Availability Manager
 * Allows staff to quickly open birthday party packages and event tickets
 * with a calendar-based interface
 */

interface TimeRange {
  start: string;
  end: string;
}

interface SelectedPackage {
  id: string;
  name: string;
  price: number;
}

export default function QuickPackageOpenPage() {
  const today = new Date();
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [timeRanges, setTimeRanges] = useState<TimeRange[]>([{ start: '12:30', end: '15:00' }]);
  const [selectedPackages, setSelectedPackages] = useState<SelectedPackage[]>([]);
  const [maxBookingsPerSlot, setMaxBookingsPerSlot] = useState(3);
  const [venue, setVenue] = useState('Party Room A');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(today);

  const { bulkOpen } = usePackageAvailability();
  const { activities } = useActivities();

  // Get birthday party packages from activities
  const partyPackages = activities.filter(
    (a) => a.activity_type === 'Party' && a.is_active
  );

  // Get week view dates
  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 }); // Monday
  const weekEnd = endOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

  const handleDateToggle = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const isSelected = selectedDates.some((d) => format(d, 'yyyy-MM-dd') === dateStr);
    
    if (isSelected) {
      setSelectedDates(selectedDates.filter((d) => format(d, 'yyyy-MM-dd') !== dateStr));
    } else {
      setSelectedDates([...selectedDates, date]);
    }
  };

  const handleAddTimeRange = () => {
    setTimeRanges([...timeRanges, { start: '12:30', end: '15:00' }]);
  };

  const handleRemoveTimeRange = (index: number) => {
    setTimeRanges(timeRanges.filter((_, i) => i !== index));
  };

  const handleTimeRangeChange = (index: number, field: 'start' | 'end', value: string) => {
    const updated = [...timeRanges];
    updated[index][field] = value;
    setTimeRanges(updated);
  };

  const handlePackageToggle = (pkg: { name: string; base_price: number; id?: string }) => {
    const id = pkg.id || pkg.name;
    const isSelected = selectedPackages.some((p) => p.id === id);
    
    if (isSelected) {
      setSelectedPackages(selectedPackages.filter((p) => p.id !== id));
    } else {
      setSelectedPackages([...selectedPackages, { 
        id, 
        name: pkg.name, 
        price: pkg.base_price 
      }]);
    }
  };

  const handleQuickSelectWeekend = () => {
    const saturday = weekDays.find((d) => d.getDay() === 6);
    const sunday = weekDays.find((d) => d.getDay() === 0);
    const weekend = [saturday, sunday].filter(Boolean) as Date[];
    
    // Add to selection (don't replace)
    const newDates = [...selectedDates];
    weekend.forEach((date) => {
      const dateStr = format(date, 'yyyy-MM-dd');
      if (!newDates.some((d) => format(d, 'yyyy-MM-dd') === dateStr)) {
        newDates.push(date);
      }
    });
    setSelectedDates(newDates);
  };

  const handleQuickSelectWeekdays = () => {
    const weekdays = weekDays.filter((d) => d.getDay() !== 0 && d.getDay() !== 6);
    
    const newDates = [...selectedDates];
    weekdays.forEach((date) => {
      const dateStr = format(date, 'yyyy-MM-dd');
      if (!newDates.some((d) => format(d, 'yyyy-MM-dd') === dateStr)) {
        newDates.push(date);
      }
    });
    setSelectedDates(newDates);
  };

  const handleBulkOpen = async () => {
    // Validation
    if (selectedDates.length === 0) {
      toast.error('Please select at least one date');
      return;
    }

    if (timeRanges.length === 0 || timeRanges.some((tr) => !tr.start || !tr.end)) {
      toast.error('Please add at least one complete time range');
      return;
    }

    if (selectedPackages.length === 0) {
      toast.error('Please select at least one package');
      return;
    }

    setIsSubmitting(true);

    try {
      const request: BulkOpenRequest = {
        dates: selectedDates.map((d) => format(d, 'yyyy-MM-dd')),
        time_ranges: timeRanges,
        packages: selectedPackages,
        max_bookings_per_slot: maxBookingsPerSlot,
        venue,
      };

      const result = await bulkOpen(request);
      
      // Calculate total slots
      const totalSlots = selectedDates.length * timeRanges.length * selectedPackages.length;
      
      toast.success(
        <div>
          <strong>Success!</strong>
          <br />
          Opened {totalSlots} package slot{totalSlots !== 1 ? 's' : ''} 
          <br />
          <span className="text-xs text-gray-600">
            {selectedDates.length} date{selectedDates.length !== 1 ? 's' : ''} × {timeRanges.length} time range{timeRanges.length !== 1 ? 's' : ''} × {selectedPackages.length} package{selectedPackages.length !== 1 ? 's' : ''}
          </span>
        </div>,
        { duration: 5000 }
      );

      // Reset form
      setSelectedDates([]);
      setTimeRanges([{ start: '12:30', end: '15:00' }]);
      setSelectedPackages([]);
    } catch (error) {
      // Error already handled by hook
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalSlots = selectedDates.length * timeRanges.length * selectedPackages.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Quick Package Availability Manager
            </h1>
          </div>
          <p className="text-gray-600">
            Open multiple birthday party packages in seconds with a simple calendar-based interface.
            Select dates, choose times, pick packages, and click "Open" – that's it!
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Calendar & Time Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Calendar */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-purple-600" />
                  Select Dates
                </h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleQuickSelectWeekend}
                    className="px-3 py-1.5 text-sm bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
                  >
                    Weekend
                  </button>
                  <button
                    type="button"
                    onClick={handleQuickSelectWeekdays}
                    className="px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Weekdays
                  </button>
                </div>
              </div>

              {/* Week Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={() => setCurrentWeek(addDays(currentWeek, -7))}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  ← Previous Week
                </button>
                <span className="text-sm font-medium text-gray-700">
                  {format(weekStart, 'MMM d')} - {format(weekEnd, 'MMM d, yyyy')}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentWeek(addDays(currentWeek, 7))}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Next Week →
                </button>
              </div>

              {/* Week Grid */}
              <div className="grid grid-cols-7 gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                    {day}
                  </div>
                ))}
                {weekDays.map((date) => {
                  const dateStr = format(date, 'yyyy-MM-dd');
                  const isSelected = selectedDates.some((d) => format(d, 'yyyy-MM-dd') === dateStr);
                  const isPast = date < today && format(date, 'yyyy-MM-dd') !== format(today, 'yyyy-MM-dd');
                  const isWeekend = date.getDay() === 0 || date.getDay() === 6;

                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => !isPast && handleDateToggle(date)}
                      disabled={isPast}
                      className={`
                        aspect-square rounded-lg text-sm font-medium transition-all
                        ${isPast
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : isSelected
                          ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-md scale-105'
                          : isWeekend
                          ? 'bg-purple-50 text-purple-900 hover:bg-purple-100 hover:scale-105'
                          : 'bg-white border border-gray-200 text-gray-900 hover:border-purple-300 hover:scale-105'
                        }
                      `}
                    >
                      <div>
                        <div>{format(date, 'd')}</div>
                        {isSelected && (
                          <CheckCircle2 className="w-3 h-3 mx-auto mt-1" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedDates.length > 0 && (
                <div className="mt-4 p-3 bg-purple-50 rounded-lg">
                  <div className="text-sm font-medium text-purple-900 mb-2">
                    Selected: {selectedDates.length} date{selectedDates.length !== 1 ? 's' : ''}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDates.map((date) => (
                      <span
                        key={format(date, 'yyyy-MM-dd')}
                        className="px-2 py-1 bg-white text-purple-700 text-xs rounded-md border border-purple-200"
                      >
                        {format(date, 'MMM d, yyyy')}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Time Ranges */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  Time Ranges
                </h2>
                <button
                  type="button"
                  onClick={handleAddTimeRange}
                  className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Add Time
                </button>
              </div>

              <div className="space-y-3">
                {timeRanges.map((range, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1 flex items-center gap-3">
                      <input
                        type="time"
                        value={range.start}
                        onChange={(e) => handleTimeRangeChange(index, 'start', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <span className="text-gray-500">to</span>
                      <input
                        type="time"
                        value={range.end}
                        onChange={(e) => handleTimeRangeChange(index, 'end', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    {timeRanges.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTimeRange(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Packages & Summary */}
          <div className="space-y-6">
            {/* Package Selection */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-purple-600" />
                Select Packages
              </h2>

              <div className="space-y-2">
                {partyPackages.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No party packages available</p>
                    <p className="text-xs mt-1">Create packages in Activities first</p>
                  </div>
                ) : (
                  partyPackages.map((pkg) => {
                    const id = pkg.name || pkg.activity_name;
                    const isSelected = selectedPackages.some((p) => p.id === id);

                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handlePackageToggle(pkg)}
                        className={`
                          w-full text-left p-3 rounded-lg border-2 transition-all
                          ${isSelected
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300 bg-white'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-medium text-gray-900 text-sm">
                              {pkg.activity_name}
                            </div>
                            <div className="text-xs text-gray-600 mt-1">
                              ${pkg.base_price.toFixed(2)}
                            </div>
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="w-5 h-5 text-purple-600" />
                          )}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Bookings Per Slot
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={maxBookingsPerSlot}
                    onChange={(e) => setMaxBookingsPerSlot(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Venue
                  </label>
                  <select
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Party Room A">Party Room A</option>
                    <option value="Party Room B">Party Room B</option>
                    <option value="Main Hall">Main Hall</option>
                    <option value="VIP Area">VIP Area</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Summary & Action */}
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Summary</h3>
              
              <div className="space-y-2 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="opacity-90">Dates selected:</span>
                  <span className="font-semibold">{selectedDates.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">Time ranges:</span>
                  <span className="font-semibold">{timeRanges.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-90">Packages:</span>
                  <span className="font-semibold">{selectedPackages.length}</span>
                </div>
                <div className="border-t border-white/20 pt-2 mt-2 flex justify-between">
                  <span className="font-semibold">Total slots to open:</span>
                  <span className="font-bold text-2xl">{totalSlots}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBulkOpen}
                disabled={totalSlots === 0 || isSubmitting}
                className={`
                  w-full py-3 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2
                  ${totalSlots === 0 || isSubmitting
                    ? 'bg-white/20 cursor-not-allowed'
                    : 'bg-white text-purple-600 hover:bg-purple-50 hover:shadow-xl hover:scale-105'
                  }
                `}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-purple-600 border-t-transparent" />
                    Opening...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Open {totalSlots} Slot{totalSlots !== 1 ? 's' : ''}
                  </>
                )}
              </button>

              {totalSlots === 0 && (
                <div className="mt-4 flex items-start gap-2 text-sm bg-white/10 rounded-lg p-3">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p className="opacity-90">
                    Select at least one date, time range, and package to get started.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-blue-800">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <strong>Select dates</strong> from the calendar (click individual days or use quick buttons)
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <strong>Add time ranges</strong> for when you want packages available
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <strong>Choose packages</strong> you want to make available for booking
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">
                4
              </div>
              <div>
                <strong>Click "Open"</strong> and all slots are created instantly!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

