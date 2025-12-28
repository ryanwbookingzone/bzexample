'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { 
  ChevronDown, ChevronLeft, ChevronRight, Plus, Calendar,
  RefreshCw, Users, Info, Search, X, Filter, Clock, MapPin,
  DollarSign, AlertCircle, Download, Edit
} from 'lucide-react';
import { useEvents, type Event } from '@/lib/hooks/useEvents';
import { useBookings } from '@/lib/hooks';
import { Badge, Button, SearchInput } from '@/shared/components/ui';
import { BookingEditModal } from '@/components/booking/BookingEditModal';
import toast from 'react-hot-toast';

// Types
type UnifiedType = 'all' | 'events' | 'bookings' | 'reservations';
type ViewMode = 'day' | 'week' | 'month';
type ItemStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'draft';

interface UnifiedItem {
  id: string;
  type: 'event' | 'booking' | 'reservation';
  title: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  venue: string;
  startTime: Date;
  endTime: Date;
  guestCount: number;
  status: ItemStatus;
  amount: number;
  balanceDue?: number;
  membershipLevel?: 'platinum' | 'gold' | 'silver';
  raw: any;
}

interface Activity {
  id: string;
  name: string;
  type: string;
  capacity: number;
}

// Sample activities for the matrix
const sampleActivities: Activity[] = [
  { id: 'bowling-1', name: 'Bowling Lane 1', type: 'bowling', capacity: 6 },
  { id: 'bowling-2', name: 'Bowling Lane 2', type: 'bowling', capacity: 6 },
  { id: 'bowling-3', name: 'Bowling Lane 3', type: 'bowling', capacity: 6 },
  { id: 'laser-1', name: 'Laser Tag Arena', type: 'laser-tag', capacity: 20 },
  { id: 'party-1', name: 'Party Room 1', type: 'party-room', capacity: 30 },
  { id: 'party-2', name: 'Party Room 2', type: 'party-room', capacity: 50 },
  { id: 'arcade-1', name: 'Arcade Zone', type: 'arcade', capacity: 100 },
  { id: 'golf-1', name: 'Mini Golf', type: 'mini-golf', capacity: 24 },
];

// Sample bookings for demo
const today = new Date();
const sampleBookings: UnifiedItem[] = [
  {
    id: 'booking-001',
    type: 'booking',
    title: 'Birthday Party',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah.johnson@email.com',
    customerPhone: '(555) 123-4567',
    venue: 'Bowling Lane 1',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 16, 0),
    guestCount: 12,
    status: 'confirmed',
    amount: 285,
    balanceDue: 85,
    membershipLevel: 'gold',
    raw: {},
  },
  {
    id: 'booking-002',
    type: 'booking',
    title: 'Corporate Event',
    customerName: 'Mike Chen',
    customerEmail: 'mchen@acmecorp.com',
    customerPhone: '(555) 234-5678',
    venue: 'Party Room 1',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 15, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 18, 0),
    guestCount: 25,
    status: 'confirmed',
    amount: 750,
    balanceDue: 0,
    membershipLevel: 'platinum',
    raw: {},
  },
  {
    id: 'booking-003',
    type: 'booking',
    title: 'Family Outing',
    customerName: 'Emily Rodriguez',
    customerEmail: 'emily.r@gmail.com',
    customerPhone: '(555) 345-6789',
    venue: 'Laser Tag Arena',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 30),
    guestCount: 6,
    status: 'in-progress',
    amount: 120,
    balanceDue: 120,
    raw: {},
  },
  {
    id: 'booking-004',
    type: 'booking',
    title: 'Kids Party',
    customerName: 'David Williams',
    customerEmail: 'dwilliams@yahoo.com',
    customerPhone: '(555) 456-7890',
    venue: 'Bowling Lane 2',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 16, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 18, 0),
    guestCount: 8,
    status: 'pending',
    amount: 195,
    balanceDue: 195,
    membershipLevel: 'silver',
    raw: {},
  },
  {
    id: 'booking-005',
    type: 'event',
    title: 'Team Building',
    customerName: 'Jennifer Adams',
    customerEmail: 'jadams@techstart.io',
    customerPhone: '(555) 567-8901',
    venue: 'Arcade Zone',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 17, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 20, 0),
    guestCount: 15,
    status: 'confirmed',
    amount: 450,
    balanceDue: 150,
    membershipLevel: 'gold',
    raw: {},
  },
  {
    id: 'booking-006',
    type: 'booking',
    title: 'Date Night',
    customerName: 'Robert & Lisa Taylor',
    customerEmail: 'taylors@email.com',
    customerPhone: '(555) 678-9012',
    venue: 'Mini Golf',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 19, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 20, 30),
    guestCount: 2,
    status: 'confirmed',
    amount: 45,
    balanceDue: 0,
    raw: {},
  },
  {
    id: 'booking-007',
    type: 'booking',
    title: 'School Trip',
    customerName: 'Lincoln Elementary',
    customerEmail: 'office@lincolnelem.edu',
    customerPhone: '(555) 789-0123',
    venue: 'Party Room 2',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
    guestCount: 45,
    status: 'in-progress',
    amount: 1200,
    balanceDue: 400,
    raw: {},
  },
  {
    id: 'booking-008',
    type: 'reservation',
    title: 'Anniversary Celebration',
    customerName: 'Mark & Susan Peters',
    customerEmail: 'peters.family@gmail.com',
    customerPhone: '(555) 890-1234',
    venue: 'Bowling Lane 3',
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 18, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 20, 0),
    guestCount: 4,
    status: 'confirmed',
    amount: 125,
    balanceDue: 25,
    membershipLevel: 'platinum',
    raw: {},
  },
];

// Helper functions
const format = (date: Date, formatStr: string): string => {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  
  return formatStr
    .replace('MMM', monthNames[date.getMonth()])
    .replace('dd', date.getDate().toString().padStart(2, '0'))
    .replace('yyyy', date.getFullYear().toString())
    .replace('h:mm a', `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`);
};

export default function UnifiedSchedulePage() {
  // State
  const [selectedType, setSelectedType] = useState<UnifiedType>('all');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilters, setStatusFilters] = useState<Record<string, boolean>>({
    pending: true,
    confirmed: true,
    'in-progress': true,
    completed: true,
    cancelled: true,
    draft: true,
  });
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  
  // Booking edit modal state
  const [selectedBooking, setSelectedBooking] = useState<UnifiedItem | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Fetch data
  const { events, isLoading: eventsLoading, error: eventsError } = useEvents();
  const { bookings: apiBookings, isLoading: bookingsLoading, isError: bookingsError } = useBookings();

  // Transform data into unified format
  const unifiedItems = useMemo<UnifiedItem[]>(() => {
    const items: UnifiedItem[] = [...sampleBookings]; // Start with sample data

    // Add events from API
    if (events) {
      events.forEach(event => {
        items.push({
          id: `event-${event.id}`,
          type: 'event',
          title: event.name,
          customerName: event.customer_name,
          venue: event.venue,
          startTime: new Date(event.start_date),
          endTime: new Date(event.end_date),
          guestCount: event.attendees,
          status: event.status as ItemStatus,
          amount: event.total_amount,
          balanceDue: event.balance_due,
          raw: event,
        });
      });
    }

    // Add bookings from API
    if (apiBookings) {
      apiBookings.forEach(booking => {
        const startTime = new Date(booking.booking_date + ' ' + booking.booking_time);
        const endTime = new Date(startTime.getTime() + 2 * 60 * 60 * 1000); // 2 hours default
        
        items.push({
          id: `booking-${booking.name}`,
          type: 'booking',
          title: 'Booking',
          customerName: booking.customer_name,
          venue: 'Main Venue',
          startTime,
          endTime,
          guestCount: booking.guest_count,
          status: booking.status.toLowerCase() as ItemStatus,
          amount: booking.total_amount,
          raw: booking,
        });
      });
    }

    return items.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
  }, [events, apiBookings]);

  // Filter items
  const filteredItems = useMemo(() => {
    return unifiedItems.filter(item => {
      // Type filter
      if (selectedType !== 'all' && item.type !== selectedType.slice(0, -1)) return false;
      
      // Status filter
      if (!statusFilters[item.status]) return false;
      
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          item.title.toLowerCase().includes(searchLower) ||
          item.customerName.toLowerCase().includes(searchLower) ||
          item.venue.toLowerCase().includes(searchLower)
        );
      }
      
      return true;
    });
  }, [unifiedItems, selectedType, statusFilters, searchTerm]);

  // Stats
  const stats = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.setHours(0, 0, 0, 0));
    const todayEnd = new Date(now.setHours(23, 59, 59, 999));

    return {
      total: filteredItems.length,
      today: filteredItems.filter(i => i.startTime >= todayStart && i.startTime <= todayEnd).length,
      confirmed: filteredItems.filter(i => i.status === 'confirmed').length,
      inProgress: filteredItems.filter(i => i.status === 'in-progress').length,
      totalRevenue: filteredItems.reduce((sum, i) => sum + i.amount, 0),
      balanceDue: filteredItems.reduce((sum, i) => sum + (i.balanceDue || 0), 0),
    };
  }, [filteredItems]);

  // Group activities by type
  const activityGroups = useMemo(() => {
    return sampleActivities.reduce((groups, activity) => {
      const type = activity.type;
      if (!groups[type]) groups[type] = [];
      groups[type].push(activity);
      return groups;
    }, {} as Record<string, Activity[]>);
  }, []);

  // Initialize expanded categories
  useEffect(() => {
    const initialExpandedState: Record<string, boolean> = {};
    Object.keys(activityGroups).forEach(type => {
      initialExpandedState[type] = true;
    });
    setExpandedCategories(initialExpandedState);
  }, [activityGroups]);

  // Time slots based on view mode
  const timeSlots = useMemo(() => {
    if (viewMode === 'day') {
      // 11 AM to 9 PM (10 hours)
      return Array.from({ length: 10 }, (_, i) => {
        const hour = i + 11;
        return {
          id: `hour-${hour}`,
          hour,
          label: hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`,
        };
      });
    } else if (viewMode === 'week') {
      // 7 days
      const start = new Date(selectedDate);
      start.setDate(start.getDate() - start.getDay());
      return Array.from({ length: 7 }, (_, i) => {
        const date = new Date(start);
        date.setDate(date.getDate() + i);
        return {
          id: `day-${i}`,
          date,
          label: format(date, 'MMM dd'),
        };
      });
    } else {
      // Month view - 4 weeks
      return Array.from({ length: 4 }, (_, i) => {
        return {
          id: `week-${i}`,
          week: i + 1,
          label: `Week ${i + 1}`,
        };
      });
    }
  }, [viewMode, selectedDate]);

  // Get items for activity and time slot
  const getItemsForSlot = useCallback((activityId: string, slot: any) => {
    return filteredItems.filter(item => {
      // Match venue/activity (simplified for now)
      if (!item.venue.toLowerCase().includes(activityId.split('-')[0])) return false;
      
      if (viewMode === 'day' && slot.hour) {
        return item.startTime.getHours() === slot.hour;
      } else if (viewMode === 'week' && slot.date) {
        return item.startTime.toDateString() === slot.date.toDateString();
      }
      return true;
    });
  }, [filteredItems, viewMode]);

  const toggleCategoryExpand = useCallback((category: string) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  }, []);

  const toggleStatusFilter = useCallback((status: string) => {
    setStatusFilters(prev => ({ ...prev, [status]: !prev[status] }));
  }, []);

  const navigateDate = useCallback((direction: 'prev' | 'next') => {
    if (viewMode === 'day') {
      setSelectedDate(prev => {
        const newDate = new Date(prev);
        newDate.setDate(newDate.getDate() + (direction === 'prev' ? -1 : 1));
        return newDate;
      });
    } else if (viewMode === 'week') {
      setSelectedDate(prev => {
        const newDate = new Date(prev);
        newDate.setDate(newDate.getDate() + (direction === 'prev' ? -7 : 7));
        return newDate;
      });
    } else {
      setSelectedDate(prev => {
        const newDate = new Date(prev);
        newDate.setMonth(newDate.getMonth() + (direction === 'prev' ? -1 : 1));
        return newDate;
      });
    }
  }, [viewMode]);

  const getStatusColor = (status: ItemStatus) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'in-progress': return 'bg-blue-500';
      case 'completed': return 'bg-gray-500';
      case 'cancelled': return 'bg-red-500';
      case 'draft': return 'bg-gray-400';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadge = (status: ItemStatus) => {
    const variants: Record<ItemStatus, 'success' | 'warning' | 'info' | 'default' | 'error'> = {
      draft: 'default',
      confirmed: 'success',
      'in-progress': 'info',
      completed: 'success',
      cancelled: 'error',
      pending: 'warning',
    };
    return <Badge variant={variants[status]}>{status.replace('_', ' ')}</Badge>;
  };

  // Open booking for editing
  const handleOpenBooking = useCallback((item: UnifiedItem) => {
    setSelectedBooking(item);
    setIsEditModalOpen(true);
  }, []);

  // Close booking modal
  const handleCloseModal = useCallback(() => {
    setIsEditModalOpen(false);
    setSelectedBooking(null);
  }, []);

  // Save booking changes
  const handleSaveBooking = useCallback(async (updatedBooking: UnifiedItem) => {
    // TODO: Implement actual API call to save booking
    // For now, we'll just update the local state and show a toast
    console.log('Saving booking:', updatedBooking);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // You would typically call your API here:
    // await updateBooking(updatedBooking.id, updatedBooking);
    
    toast.success(`${updatedBooking.type.charAt(0).toUpperCase() + updatedBooking.type.slice(1)} updated successfully!`);
    
    // Trigger a refetch of bookings
    // mutate(); // If you have access to the SWR mutate function
  }, []);

  // Delete booking
  const handleDeleteBooking = useCallback(async (bookingId: string) => {
    // TODO: Implement actual API call to delete booking
    console.log('Deleting booking:', bookingId);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // You would typically call your API here:
    // await deleteBooking(bookingId);
    
    toast.success('Booking deleted successfully!');
  }, []);

  const isLoading = eventsLoading || bookingsLoading;
  const hasError = eventsError || bookingsError;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Unified Schedule</h1>
            <p className="text-sm text-gray-600 mt-1">Events, bookings, and reservations in one view</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>
              Export
            </Button>
            <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
              New Booking
            </Button>
          </div>
        </div>

        {/* Type Selector */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex rounded-lg overflow-hidden border border-gray-200">
            {(['all', 'events', 'bookings', 'reservations'] as UnifiedType[]).map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 text-sm font-medium ${
                  selectedType === type
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Date Navigation */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigateDate('prev')}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700">
              {format(selectedDate, 'MMM dd, yyyy')}
            </div>
            <button 
              onClick={() => navigateDate('next')}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* View Mode */}
          <div className="flex rounded-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-2 text-sm ${viewMode === 'day' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
            >
              Day
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-2 text-sm ${viewMode === 'week' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
            >
              Week
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-2 text-sm ${viewMode === 'month' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
            >
              Month
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name, customer, or venue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-9 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Status Filters */}
          <div className="flex gap-2">
            {['pending', 'confirmed', 'in-progress', 'completed'].map((status) => {
              const colors = {
                pending: 'border-yellow-300 bg-yellow-50 text-yellow-700',
                confirmed: 'border-green-300 bg-green-50 text-green-700',
                'in-progress': 'border-blue-300 bg-blue-50 text-blue-700',
                completed: 'border-gray-300 bg-gray-100 text-gray-700',
              };
              
              return (
                <button 
                  key={status}
                  onClick={() => toggleStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs rounded-lg border ${
                    statusFilters[status] 
                      ? colors[status as keyof typeof colors]
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="grid grid-cols-6 gap-4">
          <div className="text-center">
            <div className="text-xs text-gray-500">Total</div>
            <div className="text-xl font-bold text-gray-900">{stats.total}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Today</div>
            <div className="text-xl font-bold text-blue-600">{stats.today}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Confirmed</div>
            <div className="text-xl font-bold text-green-600">{stats.confirmed}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">In Progress</div>
            <div className="text-xl font-bold text-blue-600">{stats.inProgress}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Revenue</div>
            <div className="text-xl font-bold text-green-600">${(stats.totalRevenue / 1000).toFixed(1)}k</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Balance Due</div>
            <div className="text-xl font-bold text-orange-600">${(stats.balanceDue / 1000).toFixed(1)}k</div>
          </div>
        </div>
      </div>

      {/* Main Content: Grid + Listing */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Venue Matrix Grid */}
        <div className="flex-1 overflow-auto bg-white border-r border-gray-200">
          <div className="min-w-max">
            <div className="grid" style={{ 
              gridTemplateColumns: `minmax(200px, auto) repeat(${timeSlots.length}, minmax(100px, 1fr))` 
            }}>
              {/* Header */}
              <div className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200 p-3 font-semibold text-gray-700">
                Venue / Activity
              </div>
              
              {timeSlots.map(slot => (
                <div key={slot.id} className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200 p-3 text-center text-sm font-medium text-gray-700">
                  {slot.label}
                </div>
              ))}

              {/* Activity Rows */}
              {Object.entries(activityGroups).map(([type, activitiesInGroup]) => (
                <div key={type} className="contents">
                  {/* Category Header */}
                  <div 
                    className="bg-gray-100 p-3 font-medium text-gray-800 cursor-pointer hover:bg-gray-200 flex items-center gap-2 border-b border-gray-200 sticky left-0"
                    onClick={() => toggleCategoryExpand(type)}
                  >
                    <span className={`transition-transform ${expandedCategories[type] ? 'rotate-180' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                    <span className="capitalize">{type.replace('-', ' ')}</span>
                  </div>
                  {timeSlots.map((_, idx) => (
                    <div key={`${type}-header-${idx}`} className="bg-gray-100 border-b border-gray-200"></div>
                  ))}

                  {/* Activity Rows */}
                  {expandedCategories[type] && activitiesInGroup.map((activity) => (
                    <div key={activity.id} className="contents">
                      <div className="p-3 border-b border-gray-200 bg-white text-sm text-gray-800 sticky left-0 bg-white">
                        <div className="font-medium">{activity.name}</div>
                        <div className="text-xs text-gray-500 mt-1">Capacity: {activity.capacity}</div>
                      </div>
                      
                      {timeSlots.map(slot => {
                        const slotItems = getItemsForSlot(activity.id, slot);
                        const hasItems = slotItems.length > 0;
                        
                        return (
                          <div 
                            key={`${activity.id}-${slot.id}`} 
                            className="border-b border-r border-gray-100 bg-white p-1 min-h-[60px] hover:bg-gray-50 transition-colors cursor-pointer"
                            onClick={() => hasItems && handleOpenBooking(slotItems[0])}
                          >
                            {hasItems && (
                              <div 
                                className={`h-full p-2 rounded border-l-4 ${getStatusColor(slotItems[0].status)} bg-opacity-10 hover:bg-opacity-20 transition-all group`}
                              >
                                <div className="flex items-start justify-between">
                                  <div className="text-xs font-semibold text-gray-900 truncate flex-1">
                                    {slotItems[0].customerName}
                                  </div>
                                  <Edit className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-1">
                                  <Users className="w-3 h-3" />
                                  <span>{slotItems[0].guestCount} guests</span>
                                </div>
                                <div className="text-[10px] text-gray-500 mt-1">
                                  {format(slotItems[0].startTime, 'h:mm a')}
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

        {/* Right: Condensed Listing (Waitlist Style) */}
        <div className="w-80 bg-white overflow-auto border-l border-gray-200">
          <div className="sticky top-0 bg-gray-50 border-b border-gray-200 p-4 z-10">
            <h3 className="font-semibold text-gray-900">Active Queue</h3>
            <p className="text-xs text-gray-500 mt-1">{filteredItems.length} items • Click to edit</p>
          </div>
          
          <div className="divide-y divide-gray-100">
            {isLoading ? (
              <div className="p-4 text-center text-sm text-gray-500">Loading...</div>
            ) : filteredItems.length === 0 ? (
              <div className="p-8 text-center">
                <Calendar className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-500">No items found</p>
              </div>
            ) : (
              filteredItems.map(item => (
                <div 
                  key={item.id} 
                  className="p-3 hover:bg-blue-50 cursor-pointer transition-colors border-l-4 group"
                  style={{ borderLeftColor: getStatusColor(item.status).replace('bg-', '#') }}
                  onClick={() => handleOpenBooking(item)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">{item.customerName}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.title}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Edit className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="text-xs">
                        {getStatusBadge(item.status)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <MapPin className="w-3 h-3" />
                      <span>{item.venue}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      <span>{format(item.startTime, 'MMM dd, h:mm a')}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Users className="w-3 h-3" />
                      <span>{item.guestCount} guests</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-green-600 font-medium">
                      <DollarSign className="w-3 h-3" />
                      <span>${item.amount.toLocaleString()}</span>
                      {item.balanceDue && item.balanceDue > 0 && (
                        <span className="text-orange-600 ml-1">
                          (${item.balanceDue.toFixed(0)} due)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Booking Edit Modal */}
      <BookingEditModal
        booking={selectedBooking}
        isOpen={isEditModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveBooking}
        onDelete={handleDeleteBooking}
      />
    </div>
  );
}

