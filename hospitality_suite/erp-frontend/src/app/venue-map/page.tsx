'use client';

/**
 * Venue Map - Interactive Floor Plans
 * Shows real-time status of tables, bowling lanes, theaters, etc.
 */

import React, { useState } from 'react';
import { Building2, Utensils, Film, Activity, Target, RefreshCw } from 'lucide-react';

type VenueType = 'overview' | 'restaurant' | 'bowling' | 'theater' | 'arcade' | 'axe-throwing';

interface VenueItem {
  id: string;
  name: string;
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';
  capacity?: number;
  currentGuests?: number;
  bookingId?: string;
}

export default function VenueMapPage() {
  const [selectedVenue, setSelectedVenue] = useState<VenueType>('overview');
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Mock venue data - TODO: Fetch from Supabase real-time
  const restaurantTables: VenueItem[] = [
    { id: 'T1', name: 'Table 1', status: 'occupied', capacity: 4, currentGuests: 4, bookingId: 'B-001' },
    { id: 'T2', name: 'Table 2', status: 'available', capacity: 4 },
    { id: 'T3', name: 'Table 3', status: 'reserved', capacity: 6, bookingId: 'B-002' },
    { id: 'T4', name: 'Table 4', status: 'occupied', capacity: 2, currentGuests: 2, bookingId: 'B-003' },
    { id: 'T5', name: 'Table 5', status: 'available', capacity: 4 },
    { id: 'T6', name: 'Table 6', status: 'occupied', capacity: 8, currentGuests: 6, bookingId: 'B-004' },
  ];

  const bowlingLanes: VenueItem[] = [
    { id: 'L1', name: 'Lane 1', status: 'occupied', capacity: 6, currentGuests: 4, bookingId: 'B-101' },
    { id: 'L2', name: 'Lane 2', status: 'available', capacity: 6 },
    { id: 'L3', name: 'Lane 3', status: 'occupied', capacity: 6, currentGuests: 6, bookingId: 'B-102' },
    { id: 'L4', name: 'Lane 4', status: 'reserved', capacity: 6, bookingId: 'B-103' },
    { id: 'L5', name: 'Lane 5', status: 'available', capacity: 6 },
    { id: 'L6', name: 'Lane 6', status: 'maintenance', capacity: 6 },
  ];

  const theaters: VenueItem[] = [
    { id: 'TH1', name: 'Theater 1', status: 'occupied', capacity: 100, currentGuests: 75 },
    { id: 'TH2', name: 'Theater 2', status: 'occupied', capacity: 100, currentGuests: 45 },
    { id: 'TH3', name: 'Theater 3', status: 'available', capacity: 80 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'occupied': return 'bg-red-500';
      case 'reserved': return 'bg-yellow-500';
      case 'maintenance': return 'bg-gray-500';
      default: return 'bg-gray-300';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'available': return 'text-green-700 bg-green-100';
      case 'occupied': return 'text-red-700 bg-red-100';
      case 'reserved': return 'text-yellow-700 bg-yellow-100';
      case 'maintenance': return 'text-gray-700 bg-gray-100';
      default: return 'text-gray-700 bg-gray-100';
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
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusTextColor(item.status)}`}>
          {item.status}
        </span>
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

  const renderVenueView = () => {
    switch (selectedVenue) {
      case 'restaurant':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Restaurant Floor Plan</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {restaurantTables.map(table => (
                <VenueCard key={table.id} item={table} />
              ))}
            </div>
          </div>
        );
      
      case 'bowling':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Bowling Lanes</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {bowlingLanes.map(lane => (
                <VenueCard key={lane.id} item={lane} />
              ))}
            </div>
          </div>
        );
      
      case 'theater':
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cinema Theaters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {theaters.map(theater => (
                <VenueCard key={theater.id} item={theater} />
              ))}
            </div>
          </div>
        );
      
      case 'overview':
      default:
        return (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Venue Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Restaurant Summary */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Utensils size={32} className="text-blue-600" />
                  <div>
                    <h3 className="text-xl font-bold">Restaurant</h3>
                    <p className="text-sm text-gray-600">Tables</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-green-600">Available</span>
                    <span className="font-bold">{restaurantTables.filter(t => t.status === 'available').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-600">Occupied</span>
                    <span className="font-bold">{restaurantTables.filter(t => t.status === 'occupied').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-yellow-600">Reserved</span>
                    <span className="font-bold">{restaurantTables.filter(t => t.status === 'reserved').length}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedVenue('restaurant')}
                  className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View Floor Plan
                </button>
              </div>

              {/* Bowling Summary */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Activity size={32} className="text-purple-600" />
                  <div>
                    <h3 className="text-xl font-bold">Bowling</h3>
                    <p className="text-sm text-gray-600">Lanes</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-green-600">Available</span>
                    <span className="font-bold">{bowlingLanes.filter(l => l.status === 'available').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-600">Occupied</span>
                    <span className="font-bold">{bowlingLanes.filter(l => l.status === 'occupied').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Maintenance</span>
                    <span className="font-bold">{bowlingLanes.filter(l => l.status === 'maintenance').length}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedVenue('bowling')}
                  className="w-full mt-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  View Lanes
                </button>
              </div>

              {/* Cinema Summary */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <Film size={32} className="text-pink-600" />
                  <div>
                    <h3 className="text-xl font-bold">Cinema</h3>
                    <p className="text-sm text-gray-600">Theaters</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-green-600">Available</span>
                    <span className="font-bold">{theaters.filter(t => t.status === 'available').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-red-600">Showing</span>
                    <span className="font-bold">{theaters.filter(t => t.status === 'occupied').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Guests</span>
                    <span className="font-bold">{theaters.reduce((sum, t) => sum + (t.currentGuests || 0), 0)}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedVenue('theater')}
                  className="w-full mt-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
                >
                  View Theaters
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Building2 size={36} className="text-purple-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Venue Map</h1>
              <p className="text-gray-600">Real-time venue status and floor plans</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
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
        </div>

        {/* Venue Selector */}
        {selectedVenue !== 'overview' && (
          <div className="mb-6">
            <button
              onClick={() => setSelectedVenue('overview')}
              className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
            >
              <Building2 size={20} />
              Back to Overview
            </button>
          </div>
        )}

        {/* Legend */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow">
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

        {/* Main Content */}
        {renderVenueView()}
      </div>
    </div>
  );
}
