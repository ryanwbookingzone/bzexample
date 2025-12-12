'use client';

import { useState, useMemo } from 'react';
import { 
  Clock, Users, Phone, Mail, CheckCircle, X, Plus, Calendar, 
  DollarSign, MapPin, AlertCircle, Download, List, Map as MapIcon,
  Filter, Search, RefreshCw, Building2, Activity as ActivityIcon
} from 'lucide-react';
import { Card, Badge, Button, SearchInput } from '@/shared/components/ui';
import { useEvents, type Event } from '@/lib/hooks/useEvents';
import toast from 'react-hot-toast';
import { downloadCSV } from '@/lib/export-utils';

// Types
interface WaitlistEntry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  partySize: number;
  activity: string;
  waitTime: number;
  status: 'waiting' | 'notified' | 'seated' | 'cancelled';
  addedAt: Date;
  notes?: string;
  type: 'waitlist';
}

interface EventEntry extends Event {
  type: 'event';
}

type UnifiedEntry = WaitlistEntry | EventEntry;

// Mock waitlist data
const mockWaitlist: WaitlistEntry[] = [
  {
    id: 'w-1',
    name: 'Johnson Family',
    phone: '(555) 123-4567',
    email: 'johnson@email.com',
    partySize: 4,
    activity: 'Bowling',
    waitTime: 15,
    status: 'waiting',
    addedAt: new Date(Date.now() - 15 * 60000),
    type: 'waitlist',
  },
  {
    id: 'w-2',
    name: 'Smith Group',
    phone: '(555) 234-5678',
    partySize: 6,
    activity: 'Party Room',
    waitTime: 25,
    status: 'waiting',
    addedAt: new Date(Date.now() - 10 * 60000),
    notes: 'Birthday celebration',
    type: 'waitlist',
  },
  {
    id: 'w-3',
    name: 'Davis Party',
    phone: '(555) 345-6789',
    email: 'davis@email.com',
    partySize: 2,
    activity: 'Restaurant',
    waitTime: 10,
    status: 'notified',
    addedAt: new Date(Date.now() - 5 * 60000),
    type: 'waitlist',
  },
];

// Venue map data
interface VenueItem {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  capacity?: number;
  currentGuests?: number;
  bookingId?: string;
  category: string;
}

const venueItems: VenueItem[] = [
  // Restaurant Tables
  { id: 'T1', name: 'Table 1', status: 'occupied', capacity: 4, currentGuests: 4, bookingId: 'B-001', category: 'restaurant' },
  { id: 'T2', name: 'Table 2', status: 'available', capacity: 4, category: 'restaurant' },
  { id: 'T3', name: 'Table 3', status: 'reserved', capacity: 6, bookingId: 'B-002', category: 'restaurant' },
  { id: 'T4', name: 'Table 4', status: 'occupied', capacity: 2, currentGuests: 2, bookingId: 'B-003', category: 'restaurant' },
  { id: 'T5', name: 'Table 5', status: 'available', capacity: 4, category: 'restaurant' },
  { id: 'T6', name: 'Table 6', status: 'occupied', capacity: 8, currentGuests: 6, bookingId: 'B-004', category: 'restaurant' },
  
  // Bowling Lanes
  { id: 'L1', name: 'Lane 1', status: 'occupied', capacity: 6, currentGuests: 4, bookingId: 'B-101', category: 'bowling' },
  { id: 'L2', name: 'Lane 2', status: 'available', capacity: 6, category: 'bowling' },
  { id: 'L3', name: 'Lane 3', status: 'occupied', capacity: 6, currentGuests: 6, bookingId: 'B-102', category: 'bowling' },
  { id: 'L4', name: 'Lane 4', status: 'reserved', capacity: 6, bookingId: 'B-103', category: 'bowling' },
  { id: 'L5', name: 'Lane 5', status: 'available', capacity: 6, category: 'bowling' },
  { id: 'L6', name: 'Lane 6', status: 'maintenance', capacity: 6, category: 'bowling' },
  
  // Party Rooms
  { id: 'P1', name: 'Party Room A', status: 'reserved', capacity: 20, bookingId: 'B-201', category: 'party' },
  { id: 'P2', name: 'Party Room B', status: 'available', capacity: 15, category: 'party' },
  { id: 'P3', name: 'Party Room C', status: 'occupied', capacity: 30, currentGuests: 25, bookingId: 'B-202', category: 'party' },
  
  // Theaters
  { id: 'TH1', name: 'Theater 1', status: 'occupied', capacity: 100, currentGuests: 75, category: 'theater' },
  { id: 'TH2', name: 'Theater 2', status: 'occupied', capacity: 100, currentGuests: 45, category: 'theater' },
  { id: 'TH3', name: 'Theater 3', status: 'available', capacity: 80, category: 'theater' },
];

export default function UnifiedOperationsPage() {
  const { events, isLoading, error } = useEvents();
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>(mockWaitlist);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'waitlist' | 'events'>('all');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [selectedVenue, setSelectedVenue] = useState<string>('overview');
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Combine waitlist and events
  const unifiedEntries = useMemo((): UnifiedEntry[] => {
    const waitlistEntries: UnifiedEntry[] = waitlist.map(w => ({ ...w, type: 'waitlist' as const }));
    const eventEntries: UnifiedEntry[] = (events || []).map(e => ({ ...e, type: 'event' as const }));
    
    let combined: UnifiedEntry[] = [];
    
    if (typeFilter === 'all') {
      combined = [...waitlistEntries, ...eventEntries];
    } else if (typeFilter === 'waitlist') {
      combined = waitlistEntries;
    } else {
      combined = eventEntries;
    }
    
    return combined.filter(entry => {
      const matchesSearch = searchTerm ? (
        ('name' in entry && entry.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        ('customer_name' in entry && entry.customer_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        ('activity' in entry && entry.activity.toLowerCase().includes(searchTerm.toLowerCase()))
      ) : true;
      
      const matchesStatus = statusFilter.length === 0 || statusFilter.includes(entry.status);
      
      return matchesSearch && matchesStatus;
    });
  }, [waitlist, events, typeFilter, searchTerm, statusFilter]);

  // Statistics
  const stats = useMemo(() => ({
    totalWaitlist: waitlist.filter(w => w.status === 'waiting' || w.status === 'notified').length,
    totalEvents: events?.length || 0,
    upcomingEvents: events?.filter(e => new Date(e.start_date) > new Date() && e.status !== 'cancelled').length || 0,
    totalRevenue: events?.reduce((sum, e) => sum + e.total_amount, 0) || 0,
    avgWaitTime: Math.round(
      waitlist.filter(w => w.status === 'waiting').reduce((sum, w) => sum + w.waitTime, 0) /
      waitlist.filter(w => w.status === 'waiting').length || 0
    ),
    availableVenues: venueItems.filter(v => v.status === 'available').length,
    occupiedVenues: venueItems.filter(v => v.status === 'occupied').length,
  }), [waitlist, events]);

  // Handlers
  const handleNotify = (entryId: string) => {
    setWaitlist(prev =>
      prev.map(entry =>
        entry.id === entryId ? { ...entry, status: 'notified' as const } : entry
      )
    );
    const entry = waitlist.find(e => e.id === entryId);
    toast.success(`Notified ${entry?.name} via SMS and email`);
  };

  const handleSeat = (entryId: string) => {
    const entry = waitlist.find(e => e.id === entryId);
    setWaitlist(prev =>
      prev.map(e => e.id === entryId ? { ...e, status: 'seated' as const } : e)
    );
    toast.success(`${entry?.name} marked as seated`);
    setTimeout(() => {
      setWaitlist(prev => prev.filter(e => e.id !== entryId));
    }, 2000);
  };

  const handleCancel = (entryId: string) => {
    const entry = waitlist.find(e => e.id === entryId);
    if (confirm(`Cancel waitlist entry for ${entry?.name}?`)) {
      setWaitlist(prev => prev.filter(e => e.id !== entryId));
      toast.success('Waitlist entry cancelled');
    }
  };

  const handleExport = () => {
    downloadCSV(unifiedEntries, 'unified-operations', ['id', 'name', 'type', 'status']);
    toast.success('Data exported!');
  };

  const getWaitingTime = (addedAt: Date) => {
    const now = new Date();
    const diff = now.getTime() - addedAt.getTime();
    return Math.floor(diff / 60000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-yellow-500';
      case 'waiting': return 'bg-orange-500';
      case 'notified': return 'bg-blue-500';
      case 'maintenance': return 'bg-gray-500';
      default: return 'bg-gray-300';
    }
  };

  const VenueCard = ({ item }: { item: VenueItem }) => (
    <div className={`relative p-6 rounded-xl border-4 transition-all hover:shadow-xl cursor-pointer ${
      item.status === 'available' ? 'border-green-500 bg-white' :
      item.status === 'occupied' ? 'border-red-500 bg-red-50' :
      item.status === 'reserved' ? 'border-yellow-500 bg-yellow-50' :
      'border-gray-500 bg-gray-50'
    }`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
        <Badge variant={
          item.status === 'available' ? 'success' :
          item.status === 'occupied' ? 'error' :
          item.status === 'reserved' ? 'warning' : 'default'
        }>
          {item.status}
        </Badge>
      </div>
      
      {item.capacity && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Capacity</span>
            <span className="font-medium">{item.capacity} guests</span>
          </div>
          {item.currentGuests && (
            <>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Current</span>
                <span className="font-medium">{item.currentGuests} guests</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className={`h-2 rounded-full ${getStatusColor(item.status)}`}
                  style={{ width: `${(item.currentGuests / item.capacity) * 100}%` }}
                />
              </div>
            </>
          )}
        </div>
      )}
      
      {item.bookingId && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500">Booking: <span className="font-mono font-medium">{item.bookingId}</span></p>
        </div>
      )}
    </div>
  );

  // Map view rendering
  const renderMapView = () => {
    const categories = {
      overview: 'All Venues',
      restaurant: 'Restaurant Tables',
      bowling: 'Bowling Lanes',
      party: 'Party Rooms',
      theater: 'Cinema Theaters',
    };

    const filteredItems = selectedVenue === 'overview' 
      ? venueItems 
      : venueItems.filter(item => item.category === selectedVenue);

    const categoryStats = (category: string) => {
      const items = venueItems.filter(v => v.category === category);
      return {
        available: items.filter(v => v.status === 'available').length,
        occupied: items.filter(v => v.status === 'occupied').length,
        reserved: items.filter(v => v.status === 'reserved').length,
        maintenance: items.filter(v => v.status === 'maintenance').length,
      };
    };

    return (
      <div className="space-y-6">
        {/* Map Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Building2 size={36} className="text-purple-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Venue Map</h2>
              <p className="text-gray-600">Real-time venue status and floor plans</p>
            </div>
          </div>
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              autoRefresh ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            <RefreshCw size={18} className={autoRefresh ? 'animate-spin' : ''} />
            Auto-refresh
          </button>
        </div>

        {/* Venue Selector */}
        {selectedVenue !== 'overview' && (
          <button
            onClick={() => setSelectedVenue('overview')}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
          >
            <Building2 size={20} />
            Back to Overview
          </button>
        )}

        {/* Legend */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span>Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span>Reserved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span>Maintenance</span>
            </div>
          </div>
        </div>

        {/* Venue Content */}
        {selectedVenue === 'overview' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Restaurant Summary */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <ActivityIcon size={32} className="text-blue-600" />
                <div>
                  <h3 className="text-xl font-bold">Restaurant</h3>
                  <p className="text-sm text-gray-600">Tables</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-green-600">Available</span>
                  <span className="font-bold">{categoryStats('restaurant').available}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Occupied</span>
                  <span className="font-bold">{categoryStats('restaurant').occupied}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-600">Reserved</span>
                  <span className="font-bold">{categoryStats('restaurant').reserved}</span>
                </div>
              </div>
              <Button variant="primary" onClick={() => setSelectedVenue('restaurant')} className="w-full mt-4">
                View Floor Plan
              </Button>
            </Card>

            {/* Bowling Summary */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <ActivityIcon size={32} className="text-purple-600" />
                <div>
                  <h3 className="text-xl font-bold">Bowling</h3>
                  <p className="text-sm text-gray-600">Lanes</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-green-600">Available</span>
                  <span className="font-bold">{categoryStats('bowling').available}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Occupied</span>
                  <span className="font-bold">{categoryStats('bowling').occupied}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Maintenance</span>
                  <span className="font-bold">{categoryStats('bowling').maintenance}</span>
                </div>
              </div>
              <Button variant="primary" onClick={() => setSelectedVenue('bowling')} className="w-full mt-4">
                View Lanes
              </Button>
            </Card>

            {/* Party Rooms Summary */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users size={32} className="text-pink-600" />
                <div>
                  <h3 className="text-xl font-bold">Party Rooms</h3>
                  <p className="text-sm text-gray-600">Event Spaces</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-green-600">Available</span>
                  <span className="font-bold">{categoryStats('party').available}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Occupied</span>
                  <span className="font-bold">{categoryStats('party').occupied}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yellow-600">Reserved</span>
                  <span className="font-bold">{categoryStats('party').reserved}</span>
                </div>
              </div>
              <Button variant="primary" onClick={() => setSelectedVenue('party')} className="w-full mt-4">
                View Rooms
              </Button>
            </Card>

            {/* Cinema Summary */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <ActivityIcon size={32} className="text-orange-600" />
                <div>
                  <h3 className="text-xl font-bold">Cinema</h3>
                  <p className="text-sm text-gray-600">Theaters</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-green-600">Available</span>
                  <span className="font-bold">{categoryStats('theater').available}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-600">Showing</span>
                  <span className="font-bold">{categoryStats('theater').occupied}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Guests</span>
                  <span className="font-bold">
                    {venueItems.filter(v => v.category === 'theater').reduce((sum, t) => sum + (t.currentGuests || 0), 0)}
                  </span>
                </div>
              </div>
              <Button variant="primary" onClick={() => setSelectedVenue('theater')} className="w-full mt-4">
                View Theaters
              </Button>
            </Card>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{categories[selectedVenue as keyof typeof categories]}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filteredItems.map(item => (
                <VenueCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // List view rendering
  const renderListView = () => (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Waitlist</div>
            <Clock className="h-5 w-5 text-orange-500" />
          </div>
          <div className="text-3xl font-bold text-orange-600">{stats.totalWaitlist}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Events</div>
            <Calendar className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-blue-600">{stats.totalEvents}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Upcoming</div>
            <Calendar className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-600">{stats.upcomingEvents}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Avg Wait</div>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats.avgWaitTime}m</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Available</div>
            <MapIcon className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-600">{stats.availableVenues}</div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Occupied</div>
            <MapIcon className="h-5 w-5 text-red-500" />
          </div>
          <div className="text-3xl font-bold text-red-600">{stats.occupiedVenues}</div>
        </Card>
      </div>

      {/* Unified Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Party/Guests
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Activity/Venue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time/Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {unifiedEntries.map((entry) => {
                if (entry.type === 'waitlist') {
                  const actualWait = getWaitingTime(entry.addedAt);
                  const isOverdue = actualWait > entry.waitTime;
                  
                  return (
                    <tr key={entry.id} className={`hover:bg-gray-50 ${isOverdue ? 'bg-red-50' : ''}`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant="warning">Waitlist</Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{entry.name}</div>
                        <div className="text-xs text-gray-500">Added {actualWait}m ago</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-gray-400" />
                            <span>{entry.phone}</span>
                          </div>
                          {entry.email && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="h-3 w-3 text-gray-400" />
                              <span>{entry.email}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{entry.partySize}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant="default">{entry.activity}</Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`text-sm font-bold ${isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
                          {actualWait}m / {entry.waitTime}m
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {isOverdue && <Badge variant="error" size="sm">OVERDUE</Badge>}
                        {!isOverdue && entry.status === 'waiting' && <Badge variant="warning" size="sm">WAITING</Badge>}
                        {entry.status === 'notified' && <Badge variant="info" size="sm">NOTIFIED</Badge>}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          {entry.status === 'waiting' && (
                            <>
                              <Button variant="primary" size="sm" onClick={() => handleNotify(entry.id)}>
                                Notify
                              </Button>
                              <Button variant="success" size="sm" onClick={() => handleSeat(entry.id)}>
                                Seat
                              </Button>
                            </>
                          )}
                          {entry.status === 'notified' && (
                            <Button variant="success" size="sm" onClick={() => handleSeat(entry.id)}>
                              Seat Now
                            </Button>
                          )}
                          <button
                            onClick={() => handleCancel(entry.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                } else {
                  const start = new Date(entry.start_date);
                  return (
                    <tr key={entry.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant="info">Event</Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{entry.name}</div>
                        <div className="text-xs text-gray-500">{entry.customer_name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">—</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-gray-400" />
                          <span className="font-medium">{entry.attendees}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-sm">{entry.venue}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-gray-400" />
                            <span>{start.toLocaleDateString()}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={
                          entry.status === 'confirmed' ? 'success' :
                          entry.status === 'in_progress' ? 'info' :
                          entry.status === 'completed' ? 'success' :
                          entry.status === 'cancelled' ? 'error' : 'default'
                        }>
                          {entry.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          {entry.balance_due > 0 && (
                            <div className="flex items-center gap-1 text-xs text-orange-600">
                              <AlertCircle className="h-3 w-3" />
                              <span>${entry.balance_due.toFixed(2)} due</span>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                }
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {unifiedEntries.length === 0 && (
        <Card className="p-12 text-center">
          <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No entries found</p>
          <p className="text-gray-500 mt-2">Adjust your filters or add new entries</p>
        </Card>
      )}
    </div>
  );

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Unified Operations</h1>
          <p className="text-gray-600 mt-1">Manage waitlist, events, and venue status in one place</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
            Add Entry
          </Button>
        </div>
      </div>

      {/* View Toggle & Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* View Toggle */}
          <div className="flex rounded-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-4 py-2 text-sm ${
                viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <List className="h-4 w-4" />
              List View
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-2 px-4 py-2 text-sm ${
                viewMode === 'map' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <MapIcon className="h-4 w-4" />
              Map View
            </button>
          </div>

          {/* Type Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-4 py-2 text-sm rounded-lg border ${
                typeFilter === 'all'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setTypeFilter('waitlist')}
              className={`px-4 py-2 text-sm rounded-lg border ${
                typeFilter === 'waitlist'
                  ? 'border-orange-500 bg-orange-50 text-orange-700'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Waitlist
            </button>
            <button
              onClick={() => setTypeFilter('events')}
              className={`px-4 py-2 text-sm rounded-lg border ${
                typeFilter === 'events'
                  ? 'border-purple-500 bg-purple-50 text-purple-700'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Events
            </button>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search by name, customer, activity..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Content */}
      {viewMode === 'list' ? renderListView() : renderMapView()}
    </div>
  );
}

