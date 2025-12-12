import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { format, startOfWeek, addDays, isSameDay, addWeeks, startOfMonth, endOfMonth, getDaysInMonth, isWithinInterval, addHours, startOfDay, endOfDay } from 'date-fns';
import { useStore } from '../../store/useStore';
import { Booking, Activity, Customer } from '../../types';
import ActivityBookingModal from './ActivityBookingModal';
import BookingDetailsModal from './BookingDetailsModal';
import { ChevronDown, ChevronLeft, ChevronRight, Plus, Calendar, Clock, RefreshCw, Users, Info, Filter, Search, X } from 'lucide-react';

interface CalendarViewProps {
  onViewBookingInPOS: (bookingId: string) => void;
}

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'booking' | 'maintenance';
  status: Booking['status'];
  activityId: string;
  customerId: string;
  guestCount: number;
  customerName?: string;
  membershipLevel?: string;
  booking?: Booking;
}

type ViewMode = 'month' | 'week' | 'day';
type TimeGrouping = 'hour' | 'week' | 'month';

export default function CalendarView({ onViewBookingInPOS }: CalendarViewProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [timeGrouping, setTimeGrouping] = useState<TimeGrouping>('hour');
  const { bookings, activities, customers } = useStore();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [expandedTimeGroups, setExpandedTimeGroups] = useState<Record<string, boolean>>({});
  const [expandedMonthDays, setExpandedMonthDays] = useState<Record<string, boolean>>({});
  const [expandedWeekHours, setExpandedWeekHours] = useState<Record<string, boolean>>({});
  const [expandedDayHours, setExpandedDayHours] = useState<Record<string, boolean>>({});
  const [showMembershipTooltip, setShowMembershipTooltip] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilters, setStatusFilters] = useState<Record<string, boolean>>({
    pending: true,
    confirmed: true,
    'in-progress': true,
    completed: true,
    cancelled: true
  });
  
  // Convert bookings to calendar events
  useEffect(() => {
    const calendarEvents: CalendarEvent[] = bookings.map(booking => {
      const activity = activities.find(a => a.id === booking.activityId);
      const customer = customers.find(c => c.id === booking.customerId);
      
      return {
        id: booking.id,
        title: `${activity?.name || 'Unknown Activity'}`,
        start: new Date(booking.startTime),
        end: new Date(booking.endTime),
        type: 'booking',
        status: booking.status,
        activityId: booking.activityId,
        customerId: booking.customerId,
        guestCount: booking.guestCount,
        customerName: customer?.name,
        membershipLevel: customer?.membershipLevel,
        booking: booking
      };
    });
    setEvents(calendarEvents);
    
    // Initialize expanded state for activity categories
    const initialExpandedState: Record<string, boolean> = {};
    const activityTypes = [...new Set(activities.map(a => a.type))];
    activityTypes.forEach(type => {
      initialExpandedState[type] = true;
    });
    setExpandedCategories(initialExpandedState);
    
    // Initialize expanded state for time groups
    setExpandedTimeGroups({
      'week-1': true,
      'week-2': true,
      'week-3': true,
      'week-4': true,
      'week-5': true,
      'month-current': true,
      'month-next': true
    });

    // Initialize expanded state for month days
    const initialMonthDaysState: Record<string, boolean> = {};
    ['month-current', 'month-next'].forEach(monthId => {
      initialMonthDaysState[monthId] = false;
    });
    
    setExpandedMonthDays(initialMonthDaysState);

    // Initialize expanded state for week hours
    const initialWeekHoursState: Record<string, boolean> = {};
    ['week-1', 'week-2', 'week-3', 'week-4'].forEach(weekId => {
      initialWeekHoursState[weekId] = false;
    });
    setExpandedWeekHours(initialWeekHoursState);

    // Initialize expanded state for day hours
    setExpandedDayHours({ 'day-current': false });
  }, [bookings, activities, customers]);

  // Filter events based on search and status filters - memoized for performance
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      // Filter by status
      if (!statusFilters[event.status]) return false;
      
      // Filter by search term
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          event.title.toLowerCase().includes(searchLower) ||
          (event.customerName && event.customerName.toLowerCase().includes(searchLower))
        );
      }
      
      return true;
    });
  }, [events, statusFilters, searchTerm]);

  // Group activities by type for better organization - memoized
  const activityGroups = useMemo(() => {
    return activities.reduce((groups, activity) => {
      const type = activity.type;
      if (!groups[type]) {
        groups[type] = [];
      }
      groups[type].push(activity);
      return groups;
    }, {} as Record<string, Activity[]>);
  }, [activities]);

  // Generate time slots based on grouping - memoized
  const getTimeSlots = useCallback(() => {
    if (timeGrouping === 'hour') {
      // Hourly time slots (11pm to 8am)
      return Array.from({ length: 10 }, (_, i) => {
        const hour = i + 11; // Start at 11 PM
        return {
          id: `hour-${hour}`,
          hour,
          label: hour === 11 ? '11pm' : 
                hour === 12 ? '12am' : 
                hour === 24 ? '12pm' : 
                hour > 12 ? `${hour-12}am` : `${hour}am`,
          group: 'hour'
        };
      });
    } else if (timeGrouping === 'week') {
      // Weekly time slots (4 weeks)
      const startOfCurrentWeek = startOfWeek(selectedDate);
      return Array.from({ length: 4 }, (_, i) => {
        const weekStart = addWeeks(startOfCurrentWeek, i);
        const weekEnd = addDays(weekStart, 6);
        return {
          id: `week-${i+1}`,
          weekStart,
          weekEnd,
          label: `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d')}`,
          group: 'week'
        };
      });
    } else {
      // Monthly time slots (current month + next month)
      const currentMonthStart = startOfMonth(selectedDate);
      const nextMonthStart = new Date(currentMonthStart);
      nextMonthStart.setMonth(nextMonthStart.getMonth() + 1);
      
      return [
        {
          id: 'month-current',
          monthStart: currentMonthStart,
          monthEnd: endOfMonth(currentMonthStart),
          label: format(currentMonthStart, 'MMMM yyyy'),
          group: 'month'
        },
        {
          id: 'month-next',
          monthStart: nextMonthStart,
          monthEnd: endOfMonth(nextMonthStart),
          label: format(nextMonthStart, 'MMMM yyyy'),
          group: 'month'
        }
      ];
    }
  }, [timeGrouping, selectedDate]);

  // Generate day slots for a specific month - memoized
  const getDaysInMonthSlot = useCallback((monthSlot: any) => {
    const daysInMonth = getDaysInMonth(monthSlot.monthStart);
    return Array.from({ length: daysInMonth }, (_, i) => {
      const day = new Date(monthSlot.monthStart);
      day.setDate(i + 1);
      return {
        id: `day-${monthSlot.id}-${i+1}`,
        date: day,
        label: format(day, 'd'),
        dayOfWeek: format(day, 'EEE'),
        monthId: monthSlot.id,
        group: 'day'
      };
    });
  }, []);

  // Generate day slots for a specific week - memoized
  const getDaysInWeekSlot = useCallback((weekSlot: any) => {
    return Array.from({ length: 7 }, (_, i) => {
      const day = addDays(weekSlot.weekStart, i);
      return {
        id: `day-${weekSlot.id}-${i+1}`,
        date: day,
        label: format(day, 'd'),
        dayOfWeek: format(day, 'EEE'),
        weekId: weekSlot.id,
        group: 'day'
      };
    });
  }, []);

  // Generate hour slots for a specific day - memoized
  const getHoursInDaySlot = useCallback((daySlot: any) => {
    return Array.from({ length: 24 }, (_, i) => {
      const hour = i;
      const hourDate = new Date(daySlot.date);
      hourDate.setHours(hour, 0, 0, 0);
      return {
        id: `hour-${daySlot.id}-${hour}`,
        hour,
        date: hourDate,
        label: format(hourDate, 'h a'),
        dayId: daySlot.id,
        group: 'hour'
      };
    });
  }, []);

  const timeSlots = useMemo(() => getTimeSlots(), [getTimeSlots]);

  // Get all day slots for expanded months - memoized
  const getAllDaySlots = useMemo(() => {
    if (timeGrouping !== 'month') return [];
    
    let allDaySlots: any[] = [];
    
    timeSlots.forEach(monthSlot => {
      if (expandedMonthDays[monthSlot.id]) {
        const daysInMonth = getDaysInMonthSlot(monthSlot);
        allDaySlots = [...allDaySlots, ...daysInMonth];
      }
    });
    
    return allDaySlots;
  }, [timeGrouping, timeSlots, expandedMonthDays, getDaysInMonthSlot]);

  // Get all day slots for expanded weeks - memoized
  const getAllDaysInWeeks = useMemo(() => {
    if (timeGrouping !== 'week') return [];
    
    let allDaySlots: any[] = [];
    
    timeSlots.forEach(weekSlot => {
      if (expandedWeekHours[weekSlot.id]) {
        const daysInWeek = getDaysInWeekSlot(weekSlot);
        allDaySlots = [...allDaySlots, ...daysInWeek];
      }
    });
    
    return allDaySlots;
  }, [timeGrouping, timeSlots, expandedWeekHours, getDaysInWeekSlot]);

  // Get all hour slots for expanded days - memoized
  const getAllHoursInDays = useMemo(() => {
    let allHourSlots: any[] = [];
    
    // For month view with expanded days
    if (timeGrouping === 'month') {
      const daySlots = getAllDaySlots;
      daySlots.forEach(daySlot => {
        if (expandedDayHours[daySlot.id]) {
          const hoursInDay = getHoursInDaySlot(daySlot);
          allHourSlots = [...allHourSlots, ...hoursInDay];
        }
      });
    }
    
    // For week view with expanded days
    if (timeGrouping === 'week') {
      const daySlots = getAllDaysInWeeks;
      daySlots.forEach(daySlot => {
        if (expandedDayHours[daySlot.id]) {
          const hoursInDay = getHoursInDaySlot(daySlot);
          allHourSlots = [...allHourSlots, ...hoursInDay];
        }
      });
    }
    
    return allHourSlots;
  }, [timeGrouping, getAllDaySlots, getAllDaysInWeeks, expandedDayHours, getHoursInDaySlot]);

  const daySlots = useMemo(() => getAllDaySlots, [getAllDaySlots]);
  const weekDaySlots = useMemo(() => getAllDaysInWeeks, [getAllDaysInWeeks]);
  const hourSlots = useMemo(() => getAllHoursInDays, [getAllHoursInDays]);

  const toggleCategoryExpand = useCallback((category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  }, []);

  const toggleTimeGroupExpand = useCallback((groupId: string, groupType: string) => {
    if (groupType === 'month') {
      // For month grouping, toggle the days expansion
      setExpandedMonthDays(prev => ({
        ...prev,
        [groupId]: !prev[groupId]
      }));
    } else if (groupType === 'week') {
      // For week grouping, toggle the days expansion
      setExpandedWeekHours(prev => ({
        ...prev,
        [groupId]: !prev[groupId]
      }));
    } else if (groupType === 'day') {
      // For day grouping, toggle the hours expansion
      setExpandedDayHours(prev => ({
        ...prev,
        [groupId]: !prev[groupId]
      }));
    }
    
    setExpandedTimeGroups(prev => ({
      ...prev,
      [groupId]: !prev[groupId]
    }));
  }, []);

  const getEventsForActivityAndTimeSlot = useCallback((activityId: string, timeSlot: any) => {
    if (timeSlot.group === 'hour' && timeSlot.date) {
      // This is an hour slot with a specific date
      const hourStart = new Date(timeSlot.date);
      const hourEnd = addHours(hourStart, 1);
      
      return filteredEvents.filter(event => {
        const eventStart = new Date(event.start);
        const eventEnd = new Date(event.end);
        return (
          event.activityId === activityId &&
          ((eventStart >= hourStart && eventStart < hourEnd) ||
           (eventEnd > hourStart && eventEnd <= hourEnd) ||
           (eventStart <= hourStart && eventEnd >= hourEnd))
        );
      });
    } else if (timeSlot.hour !== undefined && !timeSlot.date) {
      // This is a regular hour slot (without specific date)
      const slotDate = new Date(selectedDate);
      slotDate.setHours(timeSlot.hour, 0, 0, 0);
      
      return filteredEvents.filter(event => {
        const eventStart = new Date(event.start);
        const eventEnd = new Date(event.end);
        return (
          event.activityId === activityId &&
          eventStart <= slotDate &&
          eventEnd > slotDate &&
          isSameDay(eventStart, selectedDate)
        );
      });
    } else if (timeSlot.date && !timeSlot.hour) {
      // This is a day slot
      const dayStart = startOfDay(timeSlot.date);
      const dayEnd = endOfDay(timeSlot.date);
      
      return filteredEvents.filter(event => {
        const eventStart = new Date(event.start);
        const eventEnd = new Date(event.end);
        return (
          event.activityId === activityId &&
          ((eventStart >= dayStart && eventStart <= dayEnd) ||
           (eventEnd >= dayStart && eventEnd <= dayEnd) ||
           (eventStart <= dayStart && eventEnd >= dayEnd))
        );
      });
    } else if (timeSlot.weekStart && timeSlot.weekEnd) {
      // This is a week slot
      return filteredEvents.filter(event => {
        const eventStart = new Date(event.start);
        return (
          event.activityId === activityId &&
          eventStart >= timeSlot.weekStart &&
          eventStart <= timeSlot.weekEnd
        );
      });
    } else if (timeSlot.monthStart && timeSlot.monthEnd) {
      // This is a month slot
      return filteredEvents.filter(event => {
        const eventStart = new Date(event.start);
        return (
          event.activityId === activityId &&
          eventStart >= timeSlot.monthStart &&
          eventStart <= timeSlot.monthEnd
        );
      });
    }
    
    return [];
  }, [filteredEvents, selectedDate]);

  const getStatusColor = useCallback((status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success-500';
      case 'pending':
        return 'bg-warning-500';
      case 'in-progress':
        return 'bg-primary-500';
      case 'completed':
        return 'bg-gray-500';
      case 'cancelled':
        return 'bg-danger-500';
      default:
        return 'bg-gray-500';
    }
  }, []);

  const getStatusTextColor = useCallback((status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return 'text-success-500';
      case 'pending':
        return 'text-warning-500';
      case 'in-progress':
        return 'text-primary-500';
      case 'completed':
        return 'text-gray-500';
      case 'cancelled':
        return 'text-danger-500';
      default:
        return 'text-gray-500';
    }
  }, []);

  const getMembershipBadgeColor = useCallback((level?: string) => {
    switch (level) {
      case 'platinum':
        return 'bg-secondary-500';
      case 'gold':
        return 'bg-warning-500';
      case 'silver':
        return 'bg-gray-400';
      default:
        return 'bg-gray-600';
    }
  }, []);

  const getMembershipBadgeText = useCallback((level?: string) => {
    if (!level) return '';
    return level.substring(0, 1).toUpperCase();
  }, []);

  const navigateDate = useCallback((direction: 'prev' | 'next') => {
    if (viewMode === 'day') {
      setSelectedDate(prevDate => addDays(prevDate, direction === 'prev' ? -1 : 1));
    } else if (viewMode === 'week') {
      setSelectedDate(prevDate => addDays(prevDate, direction === 'prev' ? -7 : 7));
    } else {
      // Month view
      setSelectedDate(prevDate => {
        const newDate = new Date(prevDate);
        newDate.setMonth(newDate.getMonth() + (direction === 'prev' ? -1 : 1));
        return newDate;
      });
    }
  }, [viewMode]);

  // Determine the columns to display based on the current view - memoized
  const displayColumns = useMemo(() => {
    // If we have expanded hours from days, show those first
    if (hourSlots.length > 0) {
      return hourSlots;
    }
    
    // If we have expanded days from months, show those
    if (timeGrouping === 'month' && daySlots.length > 0) {
      return daySlots;
    }
    
    // If we have expanded days from weeks, show those
    if (timeGrouping === 'week' && weekDaySlots.length > 0) {
      return weekDaySlots;
    }
    
    // Otherwise show the regular time slots
    return timeSlots;
  }, [hourSlots, timeGrouping, daySlots, weekDaySlots, timeSlots]);

  // Function to truncate text
  const truncateText = useCallback((text: string, maxLength: number) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }, []);

  // Handle booking click to view details
  const handleBookingClick = useCallback((event: CalendarEvent) => {
    if (event.booking) {
      setSelectedBooking(event.booking);
      setShowBookingDetails(true);
    }
  }, []);

  // Handle view in POS button click
  const handleViewInPOS = useCallback((bookingId: string) => {
    setShowBookingDetails(false);
    onViewBookingInPOS(bookingId);
  }, [onViewBookingInPOS]);

  // Toggle status filter
  const toggleStatusFilter = useCallback((status: string) => {
    setStatusFilters(prev => ({
      ...prev,
      [status]: !prev[status]
    }));
  }, []);

  // Handle booking creation
  const handleBookingCreated = useCallback((bookingDetails: any) => {
    console.log('New booking created:', bookingDetails);
    setShowBookingModal(false);
  }, []);

  return (
    <div className="h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-soft">
      {/* Calendar Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigateDate('prev')}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-semibold text-gray-800">
              {format(selectedDate, 'MMMM dd, yyyy')}
            </h2>
            <button 
              onClick={() => navigateDate('next')}
              className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="ml-2 p-1.5 rounded-full hover:bg-gray-100 text-gray-600">
              <Calendar className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-9 py-1.5 text-sm w-64"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
            
            <div className="flex rounded-lg overflow-hidden border border-gray-200">
              <button
                onClick={() => setViewMode('day')}
                className={`px-3 py-1.5 text-sm ${viewMode === 'day' ? 'bg-primary-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Today
              </button>
              <button
                onClick={() => {
                  setViewMode('week');
                  setTimeGrouping('hour');
                }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'week' && timeGrouping === 'hour' ? 'bg-primary-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Time
              </button>
              <button
                onClick={() => {
                  setViewMode('week');
                  setTimeGrouping('week');
                }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'week' && timeGrouping === 'week' ? 'bg-primary-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Week
              </button>
              <button
                onClick={() => {
                  setViewMode('month');
                  setTimeGrouping('month');
                }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'month' ? 'bg-primary-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Month
              </button>
            </div>
            
            <div className="flex gap-2">
              <button className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowBookingModal(true)}
                className="btn btn-primary px-3 py-1.5 text-sm flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                New Booking
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-2">
            <button 
              onClick={() => toggleStatusFilter('pending')}
              className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border ${
                statusFilters.pending 
                  ? 'border-warning-300 bg-warning-50 text-warning-700' 
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="w-2 h-2 bg-warning-500 rounded-full"></span>
              pending
            </button>
            <button 
              onClick={() => toggleStatusFilter('confirmed')}
              className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border ${
                statusFilters.confirmed 
                  ? 'border-success-300 bg-success-50 text-success-700' 
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="w-2 h-2 bg-success-500 rounded-full"></span>
              confirmed
            </button>
            <button 
              onClick={() => toggleStatusFilter('in-progress')}
              className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border ${
                statusFilters['in-progress'] 
                  ? 'border-primary-300 bg-primary-50 text-primary-700' 
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
              in-progress
            </button>
            <button 
              onClick={() => toggleStatusFilter('completed')}
              className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border ${
                statusFilters.completed 
                  ? 'border-gray-300 bg-gray-100 text-gray-700' 
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              completed
            </button>
            <button 
              onClick={() => toggleStatusFilter('cancelled')}
              className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border ${
                statusFilters.cancelled 
                  ? 'border-danger-300 bg-danger-50 text-danger-700' 
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span className="w-2 h-2 bg-danger-500 rounded-full"></span>
              cancelled
            </button>
          </div>
          
          <div className="relative ml-2">
            <button 
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50"
              onMouseEnter={() => setShowMembershipTooltip(true)}
              onMouseLeave={() => setShowMembershipTooltip(false)}
            >
              <Info className="w-4 h-4" />
              Membership Badges
            </button>
            
            {showMembershipTooltip && (
              <div className="absolute top-full left-0 mt-2 w-64 p-3 rounded-lg bg-white border border-gray-200 shadow-medium z-50 animate-fade-in">
                <h4 className="text-sm font-medium text-gray-800 mb-2">Membership Level Badges</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm bg-secondary-500 flex items-center justify-center text-white text-xs font-bold">P</div>
                    <span className="text-xs text-gray-700">Platinum - Premium tier with highest benefits</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm bg-warning-500 flex items-center justify-center text-white text-xs font-bold">G</div>
                    <span className="text-xs text-gray-700">Gold - High tier with special perks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm bg-gray-400 flex items-center justify-center text-white text-xs font-bold">S</div>
                    <span className="text-xs text-gray-700">Silver - Mid tier with some benefits</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm bg-gray-600 flex items-center justify-center text-white text-xs font-bold">-</div>
                    <span className="text-xs text-gray-700">Standard - Basic membership level</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Calendar Matrix Grid */}
      <div className="flex-1 overflow-auto bg-gray-50">
        <div className="min-w-max">
          <div className="grid" style={{ 
            gridTemplateColumns: `minmax(240px, auto) 80px repeat(${displayColumns.length}, minmax(120px, 1fr))` 
          }}>
            {/* Header Row */}
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700">
              Service Category
            </div>
            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700">
              Slot
            </div>
            
            {/* Time Group Headers */}
            {hourSlots.length > 0 ? (
              // Hour headers for expanded days
              hourSlots.map(hourSlot => (
                <div 
                  key={hourSlot.id} 
                  className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700 text-center"
                >
                  {hourSlot.label}
                </div>
              ))
            ) : timeGrouping === 'hour' ? (
              // Simple hour headers
              timeSlots.map(slot => (
                <div key={slot.id} className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700 text-center">
                  {slot.label}
                </div>
              ))
            ) : timeGrouping === 'month' && daySlots.length > 0 ? (
              // Day headers for expanded months
              daySlots.map(daySlot => (
                <div 
                  key={daySlot.id} 
                  className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700 text-center cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleTimeGroupExpand(daySlot.id, 'day')}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-500">{daySlot.dayOfWeek}</span>
                    <div className="flex items-center gap-1">
                      <span>{daySlot.label}</span>
                      <span className={`w-4 h-4 flex items-center justify-center transition-transform ${
                        expandedDayHours[daySlot.id] ? 'transform rotate-180' : ''
                      }`}>
                        <ChevronDown className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : timeGrouping === 'week' && weekDaySlots.length > 0 ? (
              // Day headers for expanded weeks
              weekDaySlots.map(daySlot => (
                <div 
                  key={daySlot.id} 
                  className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700 text-center cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleTimeGroupExpand(daySlot.id, 'day')}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-500">{daySlot.dayOfWeek}</span>
                    <div className="flex items-center gap-1">
                      <span>{daySlot.label}</span>
                      <span className={`w-4 h-4 flex items-center justify-center transition-transform ${
                        expandedDayHours[daySlot.id] ? 'transform rotate-180' : ''
                      }`}>
                        <ChevronDown className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Week or Month headers with expand/collapse
              timeSlots.map(slot => (
                <div 
                  key={slot.id} 
                  className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700 text-center cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleTimeGroupExpand(slot.id, slot.group)}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span>{slot.label}</span>
                    <span className={`w-4 h-4 flex items-center justify-center transition-transform ${
                      timeGrouping === 'month' 
                        ? expandedMonthDays[slot.id] ? 'transform rotate-180' : ''
                        : timeGrouping === 'week'
                          ? expandedWeekHours[slot.id] ? 'transform rotate-180' : ''
                          : expandedTimeGroups[slot.id] ? 'transform rotate-180' : ''
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))
            )}

            {/* Activity Categories and Slots */}
            {Object.entries(activityGroups).map(([type, activitiesInGroup]) => (
              <React.Fragment key={type}>
                {/* Category Header */}
                <div 
                  className="bg-gray-100 p-3 font-medium text-gray-800 cursor-pointer hover:bg-gray-200 flex items-center gap-2 border-b border-gray-200"
                  onClick={() => toggleCategoryExpand(type)}
                >
                  <span className={`w-4 h-4 flex items-center justify-center transition-transform ${expandedCategories[type] ? 'transform rotate-180' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                  <span className="capitalize">{type.replace('-', ' ')}</span>
                </div>
                <div className="bg-gray-100 p-3 border-b border-gray-200"></div>
                {displayColumns.map(() => (
                  <div key={`${type}-header-slot`} className="bg-gray-100 border-b border-gray-200"></div>
                ))}

                {/* Activity Rows */}
                {expandedCategories[type] && activitiesInGroup.map((activity) => (
                  <React.Fragment key={activity.id}>
                    <div className="p-3 border-b border-gray-200 bg-white text-gray-800">
                      {activity.name}
                    </div>
                    <div className="p-3 border-b border-gray-200 bg-white text-center text-gray-600">
                      {activity.id.split('-')[1] || '1'}
                    </div>
                    {displayColumns.map(slot => {
                      // Only show slots for expanded time groups if not showing days or hours
                      if (timeGrouping === 'week' && weekDaySlots.length === 0 && !expandedTimeGroups[slot.id]) {
                        return (
                          <div 
                            key={`${activity.id}-${slot.id}-collapsed`} 
                            className="border-b border-gray-200 border-r border-gray-100 bg-white p-1 min-h-[40px]"
                          ></div>
                        );
                      }
                      
                      if (timeGrouping === 'month' && daySlots.length === 0 && !expandedTimeGroups[slot.id]) {
                        return (
                          <div 
                            key={`${activity.id}-${slot.id}-collapsed`} 
                            className="border-b border-gray-200 border-r border-gray-100 bg-white p-1 min-h-[40px]"
                          ></div>
                        );
                      }
                      
                      const slotEvents = getEventsForActivityAndTimeSlot(activity.id, slot);
                      
                      return (
                        <div 
                          key={`${activity.id}-${slot.id}`} 
                          className="border-b border-gray-200 border-r border-gray-100 bg-white p-1 min-h-[40px] hover:bg-gray-50 transition-colors"
                        >
                          {slotEvents.length > 0 ? (
                            <div className="h-full w-full">
                              {(slot.group === 'hour' || hourSlots.length > 0 || slot.date) && slotEvents.length === 1 ? (
                                // For hourly or day view, show detailed reservation info
                                <div 
                                  className={`p-2 rounded border ${getStatusColor(slotEvents[0].status)} bg-opacity-20 h-full cursor-pointer hover:bg-opacity-30 transition-colors`}
                                  onClick={() => handleBookingClick(slotEvents[0])}
                                >
                                  <div className="flex flex-col h-full">
                                    <div className="flex justify-between items-start">
                                      <div className="text-xs font-medium text-gray-800 truncate">
                                        {truncateText(slotEvents[0].customerName || 'Guest', 15)}
                                      </div>
                                      {slotEvents[0].membershipLevel && (
                                        <div 
                                          className={`text-[8px] px-1 rounded-sm ${getMembershipBadgeColor(slotEvents[0].membershipLevel)} text-white uppercase`}
                                          title={`${slotEvents[0].membershipLevel.charAt(0).toUpperCase() + slotEvents[0].membershipLevel.slice(1)} membership level`}
                                        >
                                          {getMembershipBadgeText(slotEvents[0].membershipLevel)}
                                        </div>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-auto">
                                      <Users className="w-3 h-3" />
                                      <span>{slotEvents[0].guestCount}</span>
                                    </div>
                                  </div>
                                </div>
                              ) : (slot.group === 'hour' || hourSlots.length > 0 || slot.date) && slotEvents.length > 1 ? (
                                // For hourly or day view with multiple events, show count with first reservation
                                <div 
                                  className={`p-2 rounded border ${getStatusColor(slotEvents[0].status)} bg-opacity-20 h-full cursor-pointer hover:bg-opacity-30 transition-colors`}
                                  onClick={() => handleBookingClick(slotEvents[0])}
                                >
                                  <div className="flex flex-col h-full">
                                    <div className="flex justify-between items-start">
                                      <div className="text-xs font-medium text-gray-800 truncate">
                                        {truncateText(slotEvents[0].customerName || 'Guest', 12)}
                                      </div>
                                      <div className="text-[8px] px-1 rounded-sm bg-gray-200 text-gray-800">
                                        +{slotEvents.length - 1}
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-auto">
                                      <Users className="w-3 h-3" />
                                      <span>{slotEvents.reduce((sum, event) => sum + event.guestCount, 0)}</span>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                // For week/month view, show count with color
                                <div 
                                  className="flex flex-col items-center justify-center h-full cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
                                  onClick={() => handleBookingClick(slotEvents[0])}
                                >
                                  <div className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(slotEvents[0].status)}`}>
                                    {slotEvents.length}
                                  </div>
                                  <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-1">
                                    <Users className="w-3 h-3" />
                                    <span>{slotEvents.reduce((sum, event) => sum + event.guestCount, 0)}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <ActivityBookingModal
          item={{
            name: 'New Booking',
            price: 0,
            image: 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg?auto=compress&cs=tinysrgb&w=800',
          }}
          onClose={() => setShowBookingModal(false)}
          onConfirm={handleBookingCreated}
        />
      )}

      {/* Booking Details Modal */}
      {showBookingDetails && selectedBooking && (
        <BookingDetailsModal
          booking={selectedBooking}
          onClose={() => setShowBookingDetails(false)}
          onViewInPOS={handleViewInPOS}
        />
      )}
    </div>
  );
}
