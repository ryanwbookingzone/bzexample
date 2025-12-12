'use client';

import React, { useState, useEffect } from 'react';
import { Home, Users, Wrench, Clock, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { frappeClient } from '@/lib/api/frappe';

interface Room {
  name: string;
  room_number: string;
  room_type: string;
  floor: number;
  status: 'Available' | 'Occupied' | 'Out of Order' | 'Maintenance';
  housekeeping_status: string;
  guest_name?: string;
  check_out_date?: string;
}

export default function RoomInventoryPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterFloor, setFilterFloor] = useState<string>('all');

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    setLoading(true);
    try {
      const roomData = await frappeClient.call('hotel.api.get_room_grid');
      setRooms(roomData || []);
    } catch (error) {
      console.error('Error loading rooms:', error);
      // Fallback to direct query
      try {
        const fallbackData = await frappeClient.getList('Hotel Room', {
          fields: ['*'],
          orderBy: 'room_number asc'
        });
        setRooms(fallbackData);
      } catch (fallbackError) {
        console.error('Fallback error:', fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'Available': 'bg-green-500',
      'Occupied': 'bg-blue-500',
      'Out of Order': 'bg-red-500',
      'Maintenance': 'bg-yellow-500'
    };
    return colors[status] || 'bg-gray-500';
  };

  const getStatusIcon = (status: string) => {
    const icons: { [key: string]: any } = {
      'Available': CheckCircle,
      'Occupied': Users,
      'Out of Order': AlertCircle,
      'Maintenance': Wrench
    };
    const Icon = icons[status] || Home;
    return <Icon className="w-5 h-5" />;
  };

  const getHousekeepingColor = (status: string) => {
    if (status.includes('Clean')) return 'text-green-600';
    if (status.includes('Dirty')) return 'text-red-600';
    if (status.includes('Inspection')) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const filteredRooms = rooms.filter(room => {
    if (filterStatus !== 'all' && room.status !== filterStatus) return false;
    if (filterFloor !== 'all' && room.floor.toString() !== filterFloor) return false;
    return true;
  });

  const floors = Array.from(new Set(rooms.map(r => r.floor))).sort();
  
  const stats = {
    total: rooms.length,
    available: rooms.filter(r => r.status === 'Available').length,
    occupied: rooms.filter(r => r.status === 'Occupied').length,
    outOfOrder: rooms.filter(r => r.status === 'Out of Order' || r.status === 'Maintenance').length,
    occupancyRate: rooms.length > 0 ? (rooms.filter(r => r.status === 'Occupied').length / rooms.length * 100).toFixed(1) : '0'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
              <Home className="w-8 h-8 mr-3 text-blue-600" />
              Room Inventory
            </h1>
            <p className="text-gray-600">Real-time room status and availability</p>
          </div>
          <button
            onClick={loadRooms}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Total Rooms</span>
              <Home className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Available</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-green-600">{stats.available}</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Occupied</span>
              <Users className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold text-blue-600">{stats.occupied}</div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Out of Service</span>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-red-600">{stats.outOfOrder}</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-100 text-sm font-medium">Occupancy</span>
              <Clock className="w-5 h-5 text-blue-200" />
            </div>
            <div className="text-3xl font-bold">{stats.occupancyRate}%</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Filters:</span>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Status</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Out of Order">Out of Order</option>
            <option value="Maintenance">Maintenance</option>
          </select>
          
          <select
            value={filterFloor}
            onChange={(e) => setFilterFloor(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Floors</option>
            {floors.map(floor => (
              <option key={floor} value={floor.toString()}>Floor {floor}</option>
            ))}
          </select>
          
          <span className="text-sm text-gray-600 ml-auto">
            Showing {filteredRooms.length} of {rooms.length} rooms
          </span>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-6 gap-4">
          {filteredRooms.map((room) => (
            <div
              key={room.name}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden border-t-4"
              style={{ borderTopColor: getStatusColor(room.status).replace('bg-', '#').replace('500', '') }}
            >
              <div className="p-4">
                {/* Room Number */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-gray-900">{room.room_number}</span>
                  <div className={`${getStatusColor(room.status)} text-white p-2 rounded-lg`}>
                    {getStatusIcon(room.status)}
                  </div>
                </div>

                {/* Room Type */}
                <div className="text-xs text-gray-600 mb-2 font-medium">{room.room_type}</div>

                {/* Status */}
                <div className={`text-xs px-2 py-1 rounded-full ${getStatusColor(room.status)} text-white font-medium inline-block mb-2`}>
                  {room.status}
                </div>

                {/* Housekeeping Status */}
                <div className={`text-xs ${getHousekeepingColor(room.housekeeping_status)} font-medium`}>
                  {room.housekeeping_status}
                </div>

                {/* Guest Info (if occupied) */}
                {room.status === 'Occupied' && room.guest_name && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="text-xs text-gray-600 mb-1">Guest:</div>
                    <div className="text-sm font-semibold text-gray-900 truncate">{room.guest_name}</div>
                    {room.check_out_date && (
                      <div className="text-xs text-gray-500 mt-1">
                        Out: {new Date(room.check_out_date).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                )}

                {/* Floor (bottom) */}
                <div className="text-xs text-gray-400 mt-2">Floor {room.floor}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredRooms.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Home className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Rooms Found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}

        {/* Legend */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Status Legend</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm text-gray-700">Available - Ready to rent</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm text-gray-700">Occupied - Guest in room</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-700">Out of Order - Unavailable</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm text-gray-700">Maintenance - Being serviced</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

