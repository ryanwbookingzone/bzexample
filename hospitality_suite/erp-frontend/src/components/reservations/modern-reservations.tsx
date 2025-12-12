'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  ChevronDown, ChevronLeft, ChevronRight, Plus, Calendar,
  RefreshCw, Users, Info, Search, X, Map, List, ExternalLink,
  Save, Trash2, PlusCircle, MinusCircle, Edit2
} from 'lucide-react';
import { useRouter } from 'next/navigation';

// Types
interface ItemAddOn {
  id: string;
  name: string;
  price: number;
  category: string;
}

interface BookingAddOn extends ItemAddOn {
  quantity: number;
}

interface Booking {
  id: string;
  type: 'reservation' | 'event';
  activityId: string; // This acts as the "Plan"
  customerId: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  notes?: string;
  planVariables?: { key: string; value: string }[];
  addOns?: BookingAddOn[];
}

interface Activity {
  id: string;
  name: string;
  type: string;
  price: number;
  description?: string;
}

interface Customer {
  id: string;
  name: string;
  membershipLevel?: 'platinum' | 'gold' | 'silver';
}

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'booking';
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

// Sample data
const sampleActivities: Activity[] = [
  { id: 'bowling-1', name: 'Bowling Lane 1', type: 'bowling', price: 25 },
  { id: 'bowling-2', name: 'Bowling Lane 2', type: 'bowling', price: 25 },
  { id: 'laser-1', name: 'Laser Tag Arena', type: 'laser-tag', price: 20 },
  { id: 'arcade-1', name: 'Arcade Zone', type: 'arcade', price: 15 },
  { id: 'golf-1', name: 'Mini Golf', type: 'mini-golf', price: 18, description: '18-hole adventure course' },
];

const sampleAddons: ItemAddOn[] = [
  { id: 'shoe-rental', name: 'Shoe Rental', price: 5, category: 'Equipment' },
  { id: 'socks', name: 'Socks', price: 3, category: 'Merchandise' },
  { id: 'pizza-large', name: 'Large Pizza', price: 22, category: 'Food' },
  { id: 'soda-pitcher', name: 'Soda Pitcher', price: 8, category: 'Beverage' },
  { id: 'birthday-cake', name: 'Birthday Cake', price: 45, category: 'Food' },
  { id: 'party-host', name: 'Private Party Host', price: 100, category: 'Service' },
];

const sampleCustomers: Customer[] = [
  { id: 'cust-1', name: 'John Smith', membershipLevel: 'gold' },
  { id: 'cust-2', name: 'Jane Doe', membershipLevel: 'platinum' },
  { id: 'cust-3', name: 'Robert Wilson' },
];

const sampleBookings: Booking[] = [
  {
    id: 'book-1',
    type: 'reservation',
    activityId: 'bowling-1',
    customerId: 'cust-1',
    startTime: new Date().toISOString(),
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    guestCount: 4,
    status: 'confirmed',
    addOns: [
      { id: 'shoe-rental', name: 'Shoe Rental', price: 5, category: 'Equipment', quantity: 4 },
      { id: 'pizza-large', name: 'Large Pizza', price: 22, category: 'Food', quantity: 1 }
    ]
  },
  {
    id: 'book-2',
    type: 'event',
    activityId: 'laser-1',
    customerId: 'cust-2',
    startTime: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    guestCount: 6,
    status: 'pending',
    addOns: []
  },
];

// Helper functions
const format = (date: Date, formatStr: string): string => {
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
  const shortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const shortDayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  return formatStr
    .replace('MMMM', monthNames[date.getMonth()])
    .replace('MMM', shortMonthNames[date.getMonth()])
    .replace('dd', date.getDate().toString().padStart(2, '0'))
    .replace('d', date.getDate().toString())
    .replace('yyyy', date.getFullYear().toString())
    .replace('EEE', shortDayNames[date.getDay()])
    .replace('EEEE', dayNames[date.getDay()]);
};

const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const addWeeks = (date: Date, weeks: number): Date => addDays(date, weeks * 7);

const startOfWeek = (date: Date): Date => {
  const result = new Date(date);
  const day = result.getDay();
  result.setDate(result.getDate() - day);
  return result;
};

const startOfMonth = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), 1);
const endOfMonth = (date: Date): Date => new Date(date.getFullYear(), date.getMonth() + 1, 0);
const getDaysInMonth = (date: Date): number => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

export default function ModernReservations() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [timeGrouping, setTimeGrouping] = useState<TimeGrouping>('hour');
  const [bookings, setBookings] = useState<Booking[]>(sampleBookings);
  const [activities] = useState<Activity[]>(sampleActivities);
  const [customers] = useState<Customer[]>(sampleCustomers);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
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
        type: 'booking' as const,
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
    
    // Initialize time groups
    setExpandedTimeGroups({
      'week-1': true, 'week-2': true, 'week-3': true, 'week-4': true,
      'month-current': true, 'month-next': true
    });
  }, [bookings, activities, customers]);

  // Filter events
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      if (!statusFilters[event.status]) return false;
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

  // Group activities by type
  const activityGroups = useMemo(() => {
    return activities.reduce((groups, activity) => {
      const type = activity.type;
      if (!groups[type]) groups[type] = [];
      groups[type].push(activity);
      return groups;
    }, {} as Record<string, Activity[]>);
  }, [activities]);

  // Generate time slots
  const getTimeSlots = useCallback(() => {
    if (timeGrouping === 'hour') {
      return Array.from({ length: 10 }, (_, i) => {
        const hour = i + 11; // 11pm to 8am
        return {
          id: `hour-${hour}`,
          hour,
          label: hour === 11 ? '11pm' : hour === 12 ? '12am' : hour === 24 ? '12pm' : hour > 12 ? `${hour-12}am` : `${hour}am`,
          group: 'hour' as const
        };
      });
    } else if (timeGrouping === 'week') {
      const startOfCurrentWeek = startOfWeek(selectedDate);
      return Array.from({ length: 4 }, (_, i) => {
        const weekStart = addWeeks(startOfCurrentWeek, i);
        const weekEnd = addDays(weekStart, 6);
        return {
          id: `week-${i+1}`,
          weekStart,
          weekEnd,
          label: `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d')}`,
          group: 'week' as const
        };
      });
    } else {
      const currentMonthStart = startOfMonth(selectedDate);
      const nextMonthStart = new Date(currentMonthStart);
      nextMonthStart.setMonth(nextMonthStart.getMonth() + 1);
      
      return [
        {
          id: 'month-current',
          monthStart: currentMonthStart,
          monthEnd: endOfMonth(currentMonthStart),
          label: format(currentMonthStart, 'MMMM yyyy'),
          group: 'month' as const
        },
        {
          id: 'month-next',
          monthStart: nextMonthStart,
          monthEnd: endOfMonth(nextMonthStart),
          label: format(nextMonthStart, 'MMMM yyyy'),
          group: 'month' as const
        }
      ];
    }
  }, [timeGrouping, selectedDate]);

  const timeSlots = useMemo(() => getTimeSlots(), [getTimeSlots]);
  const displayColumns = useMemo(() => timeSlots, [timeSlots]);

  const toggleCategoryExpand = useCallback((category: string) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  }, []);

  const getStatusColor = useCallback((status: Booking['status']) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'in-progress': return 'bg-blue-500';
      case 'completed': return 'bg-gray-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  }, []);

  const navigateDate = useCallback((direction: 'prev' | 'next') => {
    if (viewMode === 'day') {
      setSelectedDate(prevDate => addDays(prevDate, direction === 'prev' ? -1 : 1));
    } else if (viewMode === 'week') {
      setSelectedDate(prevDate => addDays(prevDate, direction === 'prev' ? -7 : 7));
    } else {
      setSelectedDate(prevDate => {
        const newDate = new Date(prevDate);
        newDate.setMonth(newDate.getMonth() + (direction === 'prev' ? -1 : 1));
        return newDate;
      });
    }
  }, [viewMode]);

  const toggleStatusFilter = useCallback((status: string) => {
    setStatusFilters(prev => ({ ...prev, [status]: !prev[status] }));
  }, []);

  const getEventsForActivityAndTimeSlot = useCallback((activityId: string, timeSlot: any) => {
    return filteredEvents.filter(event => event.activityId === activityId);
  }, [filteredEvents]);

  const [availableAddons] = useState<ItemAddOn[]>(sampleAddons);

  const handleSaveBooking = (updatedBooking: Booking) => {
    setBookings(prev => prev.map(b => b.id === updatedBooking.id ? updatedBooking : b));
    setEditingBooking(null);
  };

  const handleToggleAddon = (addon: ItemAddOn) => {
    if (!editingBooking) return;
    const currentAddons = editingBooking.addOns || [];
    const exists = currentAddons.find(a => a.id === addon.id);

    if (exists) {
      setEditingBooking({
        ...editingBooking,
        addOns: currentAddons.filter(a => a.id !== addon.id)
      });
    } else {
      setEditingBooking({
        ...editingBooking,
        addOns: [...currentAddons, { ...addon, quantity: 1 }]
      });
    }
  };

  const handleUpdateAddonQuantity = (addonId: string, delta: number) => {
    if (!editingBooking) return;
    const currentAddons = editingBooking.addOns || [];
    
    setEditingBooking({
      ...editingBooking,
      addOns: currentAddons.map(a => {
        if (a.id === addonId) {
          const newQty = Math.max(1, a.quantity + delta);
          return { ...a, quantity: newQty };
        }
        return a;
      })
    });
  };

  const handleAddNewVariable = () => {
    if (!editingBooking) return;
    const currentVars = editingBooking.planVariables || [];
    setEditingBooking({
      ...editingBooking,
      planVariables: [...currentVars, { key: '', value: '' }]
    });
  };

  const handleUpdateVariable = (index: number, field: 'key' | 'value', value: string) => {
    if (!editingBooking) return;
    const currentVars = [...(editingBooking.planVariables || [])];
    currentVars[index] = { ...currentVars[index], [field]: value };
    setEditingBooking({
      ...editingBooking,
      planVariables: currentVars
    });
  };

  const handleRemoveVariable = (index: number) => {
    if (!editingBooking) return;
    const currentVars = [...(editingBooking.planVariables || [])];
    currentVars.splice(index, 1);
    setEditingBooking({
      ...editingBooking,
      planVariables: currentVars
    });
  };

  const handleNewBooking = () => {
    const newBooking: Booking = {
      id: `book-${Date.now()}`,
      type: 'reservation',
      activityId: activities[0]?.id || '',
      customerId: customers[0]?.id || '',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour default
      guestCount: 2,
      status: 'pending',
      addOns: [],
      planVariables: []
    };
    setEditingBooking(newBooking);
    setShowBookingModal(true);
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-soft">
      {/* Quick Access Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h3 className="font-semibold text-sm">Unified Operations View Available</h3>
              <p className="text-xs text-blue-100">Manage reservations, waitlist, events, and venue maps in one place</p>
            </div>
          </div>
          <button
            onClick={() => router.push('/unified-operations')}
            className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            Open Unified View
          </button>
        </div>
      </div>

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
                onClick={() => { setViewMode('day'); setTimeGrouping('hour'); }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'day' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Today
              </button>
              <button
                onClick={() => { setViewMode('week'); setTimeGrouping('hour'); }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'week' && timeGrouping === 'hour' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Time
              </button>
              <button
                onClick={() => { setViewMode('week'); setTimeGrouping('week'); }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'week' && timeGrouping === 'week' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Week
              </button>
              <button
                onClick={() => { setViewMode('month'); setTimeGrouping('month'); }}
                className={`px-3 py-1.5 text-sm ${viewMode === 'month' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
              >
                Month
              </button>
            </div>
            
            <div className="flex gap-2">
              <button className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={handleNewBooking}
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
            {['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'].map((status) => {
              const colors = {
                pending: { border: 'border-yellow-300', bg: 'bg-yellow-50', text: 'text-yellow-700', dot: 'bg-yellow-500' },
                confirmed: { border: 'border-green-300', bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
                'in-progress': { border: 'border-blue-300', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
                completed: { border: 'border-gray-300', bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-500' },
                cancelled: { border: 'border-red-300', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' }
              };
              const color = colors[status as keyof typeof colors];
              
              return (
                <button 
                  key={status}
                  onClick={() => toggleStatusFilter(status)}
                  className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border ${
                    statusFilters[status] 
                      ? `${color.border} ${color.bg} ${color.text}` 
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className={`w-2 h-2 ${color.dot} rounded-full`}></span>
                  {status}
                </button>
              );
            })}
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
                    <div className="w-5 h-5 rounded-sm bg-purple-500 flex items-center justify-center text-white text-xs font-bold">P</div>
                    <span className="text-xs text-gray-700">Platinum - Premium tier</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm bg-yellow-500 flex items-center justify-center text-white text-xs font-bold">G</div>
                    <span className="text-xs text-gray-700">Gold - High tier</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-sm bg-gray-400 flex items-center justify-center text-white text-xs font-bold">S</div>
                    <span className="text-xs text-gray-700">Silver - Mid tier</span>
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
            
            {/* Time Headers */}
            {timeSlots.map(slot => (
              <div key={slot.id} className="sticky top-0 z-10 bg-white border-b border-gray-200 p-3 font-medium text-gray-700 text-center">
                {slot.label}
              </div>
            ))}

            {/* Activity Categories and Slots */}
            {Object.entries(activityGroups).map(([type, activitiesInGroup]) => (
              <div key={type} className="contents">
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
                {displayColumns.map((_, idx) => (
                  <div key={`${type}-header-${idx}`} className="bg-gray-100 border-b border-gray-200"></div>
                ))}

                {/* Activity Rows */}
                {expandedCategories[type] && activitiesInGroup.map((activity) => (
                  <div key={activity.id} className="contents">
                    <div className="p-3 border-b border-gray-200 bg-white text-gray-800">
                      {activity.name}
                    </div>
                    <div className="p-3 border-b border-gray-200 bg-white text-center text-gray-600">
                      {activity.id.split('-')[1] || '1'}
                    </div>
                    {displayColumns.map(slot => {
                      const slotEvents = getEventsForActivityAndTimeSlot(activity.id, slot);
                      
                      return (
                        <div 
                          key={`${activity.id}-${slot.id}`} 
                          className="border-b border-gray-200 border-r border-gray-100 bg-white p-1 min-h-[40px] hover:bg-gray-50 transition-colors"
                        >
                          {slotEvents.length > 0 && (
                            <div 
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingBooking(slotEvents[0].booking!);
                              }}
                              className={`p-2 rounded border ${getStatusColor(slotEvents[0].status)} bg-opacity-20 h-full cursor-pointer hover:bg-opacity-30 transition-colors`}
                            >
                              <div className="flex flex-col h-full">
                                <div className="flex justify-between items-start">
                                  <div className="text-xs font-medium text-gray-800 truncate">
                                    {slotEvents[0].customerName || 'Guest'}
                                  </div>
                                  {slotEvents[0].membershipLevel && (
                                    <div 
                                      className={`text-[8px] px-1 rounded-sm ${
                                        slotEvents[0].membershipLevel === 'platinum' ? 'bg-purple-500' :
                                        slotEvents[0].membershipLevel === 'gold' ? 'bg-yellow-500' : 'bg-gray-400'
                                      } text-white uppercase`}
                                    >
                                      {slotEvents[0].membershipLevel.substring(0, 1)}
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-auto">
                                  <Users className="w-3 h-3" />
                                  <span>{slotEvents[0].guestCount}</span>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Booking Modal */}
      {(editingBooking || showBookingModal) && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => {
            setEditingBooking(null);
            setShowBookingModal(false);
          }}
        >
          <div 
            className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingBooking ? 'Edit Reservation' : 'New Booking'}
              </h3>
              <button 
                onClick={() => {
                  setEditingBooking(null);
                  setShowBookingModal(false);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editingBooking ? (
              <div className="space-y-6">
                {/* Booking Type Toggle */}
                <div className="flex justify-center mb-4">
                  <div className="bg-gray-100 p-1 rounded-lg flex">
                    <button
                      type="button"
                      onClick={() => setEditingBooking({ ...editingBooking, type: 'reservation' })}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        editingBooking.type === 'reservation'
                          ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
                      }`}
                    >
                      Standard Reservation
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBooking({ ...editingBooking, type: 'event' })}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                        editingBooking.type === 'event'
                          ? 'bg-white text-purple-600 shadow-sm ring-1 ring-black/5'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
                      }`}
                    >
                      Event / Party
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
                    <select 
                      className="input w-full"
                      value={editingBooking.customerId}
                      onChange={(e) => setEditingBooking({...editingBooking, customerId: e.target.value})}
                    >
                      {customers.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.membershipLevel || 'Standard'})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Plan / Activity</label>
                    <select 
                      className="input w-full"
                      value={editingBooking.activityId}
                      onChange={(e) => setEditingBooking({...editingBooking, activityId: e.target.value})}
                    >
                      {activities.map(a => (
                        <option key={a.id} value={a.id}>{a.name} (${a.price})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                    <input 
                      type="datetime-local"
                      className="input w-full"
                      value={editingBooking.startTime.slice(0, 16)}
                      onChange={(e) => setEditingBooking({...editingBooking, startTime: new Date(e.target.value).toISOString()})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                    <input 
                      type="datetime-local"
                      className="input w-full"
                      value={editingBooking.endTime.slice(0, 16)}
                      onChange={(e) => setEditingBooking({...editingBooking, endTime: new Date(e.target.value).toISOString()})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guest Count</label>
                    <input 
                      type="number"
                      className="input w-full"
                      value={editingBooking.guestCount}
                      onChange={(e) => setEditingBooking({...editingBooking, guestCount: parseInt(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select 
                      className="input w-full"
                      value={editingBooking.status}
                      onChange={(e) => setEditingBooking({...editingBooking, status: e.target.value as any})}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Add-ons & Extras Section */}
                <div className="border-t border-gray-200 pt-4">
                   <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
                     <PlusCircle className="w-4 h-4" />
                     Add-ons & Extras
                   </h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-gray-50 p-4 rounded-lg max-h-60 overflow-y-auto">
                     {(availableAddons || []).length > 0 ? (
                       availableAddons.map(addon => {
                         const existing = (editingBooking.addOns || []).find(a => a.id === addon.id);
                         const isSelected = !!existing;
                         
                         return (
                           <div 
                             key={addon.id}
                             className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer ${
                               isSelected 
                                 ? 'border-blue-500 bg-blue-50' 
                                 : 'border-gray-200 bg-white hover:border-blue-300'
                             }`}
                             onClick={() => handleToggleAddon(addon)}
                           >
                             <div className="flex-1">
                               <div className="flex items-center gap-2">
                                 <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                                   isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-400 bg-white'
                                 }`}>
                                   {isSelected && <div className="w-2 h-2 bg-white rounded-sm" />}
                                 </div>
                                 <span className="font-medium text-sm text-gray-900">{addon.name}</span>
                               </div>
                               <div className="ml-6 text-xs text-gray-500">${addon.price.toFixed(2)} • {addon.category}</div>
                             </div>
                             
                             {isSelected && (
                               <div className="flex items-center gap-2 ml-2" onClick={(e) => e.stopPropagation()}>
                                 <button 
                                   onClick={() => handleUpdateAddonQuantity(addon.id, -1)}
                                   className="p-1 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 transition-colors"
                                   type="button"
                                 >
                                   <MinusCircle className="w-3 h-3" />
                                 </button>
                                 <span className="text-sm font-medium w-4 text-center select-none">{existing?.quantity}</span>
                                 <button 
                                   onClick={() => handleUpdateAddonQuantity(addon.id, 1)}
                                   className="p-1 rounded-full bg-white border border-gray-200 hover:bg-gray-100 text-gray-600 transition-colors"
                                   type="button"
                                 >
                                   <PlusCircle className="w-3 h-3" />
                                 </button>
                               </div>
                             )}
                           </div>
                         );
                       })
                     ) : (
                       <p className="col-span-2 text-center text-gray-500 py-4">No add-ons available.</p>
                     )}
                   </div>
                </div>

                {/* Dynamic Plan Variables Section */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-medium text-gray-900 flex items-center gap-2">
                      <List className="w-4 h-4" />
                      Custom Fields / Notes
                    </h4>
                    <button 
                      onClick={handleAddNewVariable}
                      className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Add Field
                    </button>
                  </div>
                  
                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    {(editingBooking.planVariables || []).length === 0 && (
                      <p className="text-sm text-gray-500 text-center py-2">No custom fields added.</p>
                    )}
                    {(editingBooking.planVariables || []).map((variable, index) => (
                      <div key={index} className="flex gap-3 items-start">
                        <div className="flex-1">
                          <input
                            type="text"
                            placeholder="Label (e.g. 'Setup Style')"
                            className="input w-full text-sm"
                            value={variable.key}
                            onChange={(e) => handleUpdateVariable(index, 'key', e.target.value)}
                          />
                        </div>
                        <div className="flex-1">
                          <input
                            type="text"
                            placeholder="Value"
                            className="input w-full text-sm"
                            value={variable.value}
                            onChange={(e) => handleUpdateVariable(index, 'value', e.target.value)}
                          />
                        </div>
                        <button 
                          onClick={() => handleRemoveVariable(index)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <button 
                    onClick={() => setEditingBooking(null)}
                    className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => handleSaveBooking(editingBooking)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">New booking form placeholder...</p>
                <button 
                  onClick={() => setShowBookingModal(false)}
                  className="btn btn-primary mt-4"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
