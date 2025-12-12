'use client';

import { useState, useEffect } from 'react';
import { Monitor, Users, Clock, AlertCircle, Check, Edit, Trash2, Plus } from 'lucide-react';

/**
 * Multi-Station Management Dashboard
 * 
 * Features:
 * - View all stations across venue
 * - Track employee assignments
 * - Monitor station status (active/maintenance)
 * - Real-time utilization metrics
 * - Shift scheduling
 */

interface Station {
  id: string;
  stationName: string;
  stationCode: string;
  stationType: string;
  outlet: string;
  status: 'Active' | 'Inactive' | 'Maintenance';
  capacity: number;
  serviceArea: string;
  assignedEmployee?: {
    name: string;
    id: string;
  };
  shiftStart?: string;
  shiftEnd?: string;
  currentUtilization: number; // 0-100%
  todayTransactions: number;
  avgServiceTime: number; // seconds
}

export default function StationManagementPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  useEffect(() => {
    fetchStations();
  }, []);

  async function fetchStations() {
    try {
      setLoading(true);
      
      // TODO: Replace with actual Frappe API call
      // const response = await fetch('/api/stations');
      // const data = await response.json();
      
      // Mock data for now
      const mockStations: Station[] = [
        {
          id: 'ST-001',
          stationName: 'Front Desk #1',
          stationCode: 'FD1',
          stationType: 'Front Desk',
          outlet: 'Main Venue',
          status: 'Active',
          capacity: 30,
          serviceArea: 'General',
          assignedEmployee: { name: 'Sarah Johnson', id: 'EMP-001' },
          shiftStart: '2025-02-01T10:00:00',
          shiftEnd: '2025-02-01T18:00:00',
          currentUtilization: 75,
          todayTransactions: 142,
          avgServiceTime: 180,
        },
        {
          id: 'ST-002',
          stationName: 'Skate Rental Counter',
          stationCode: 'SKT1',
          stationType: 'Skate Rental',
          outlet: 'Main Venue',
          status: 'Active',
          capacity: 40,
          serviceArea: 'Skating',
          assignedEmployee: { name: 'Michael Chen', id: 'EMP-002' },
          shiftStart: '2025-02-01T11:00:00',
          shiftEnd: '2025-02-01T19:00:00',
          currentUtilization: 62,
          todayTransactions: 98,
          avgServiceTime: 120,
        },
        {
          id: 'ST-003',
          stationName: 'Food Counter',
          stationCode: 'FOD1',
          stationType: 'Food Counter',
          outlet: 'Main Venue',
          status: 'Active',
          capacity: 25,
          serviceArea: 'Food & Beverage',
          assignedEmployee: { name: 'Emily Rodriguez', id: 'EMP-003' },
          shiftStart: '2025-02-01T12:00:00',
          shiftEnd: '2025-02-01T20:00:00',
          currentUtilization: 88,
          todayTransactions: 76,
          avgServiceTime: 240,
        },
        {
          id: 'ST-004',
          stationName: 'Redemption Counter',
          stationCode: 'RDM1',
          stationType: 'Redemption Counter',
          outlet: 'Main Venue',
          status: 'Active',
          capacity: 20,
          serviceArea: 'Redemption',
          currentUtilization: 45,
          todayTransactions: 34,
          avgServiceTime: 300,
        },
        {
          id: 'ST-005',
          stationName: 'Mobile Cart #1',
          stationCode: 'MOB1',
          stationType: 'Mobile Cart',
          outlet: 'Main Venue',
          status: 'Inactive',
          capacity: 15,
          serviceArea: 'General',
          currentUtilization: 0,
          todayTransactions: 0,
          avgServiceTime: 0,
        },
        {
          id: 'ST-006',
          stationName: 'Front Desk #2',
          stationCode: 'FD2',
          stationType: 'Front Desk',
          outlet: 'Main Venue',
          status: 'Maintenance',
          capacity: 30,
          serviceArea: 'General',
          currentUtilization: 0,
          todayTransactions: 0,
          avgServiceTime: 0,
        },
      ];

      setStations(mockStations);
    } catch (error) {
      console.error('Error fetching stations:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredStations = stations.filter(station => {
    if (filterType !== 'All' && station.stationType !== filterType) return false;
    if (filterStatus !== 'All' && station.status !== filterStatus) return false;
    return true;
  });

  const activeStations = stations.filter(s => s.status === 'Active').length;
  const avgUtilization = stations.reduce((sum, s) => sum + s.currentUtilization, 0) / stations.length;
  const totalTransactions = stations.reduce((sum, s) => sum + s.todayTransactions, 0);
  const unstaffedStations = stations.filter(s => s.status === 'Active' && !s.assignedEmployee).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6 h-32"></div>
              ))}
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 h-96"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Station Management</h1>
            <p className="text-gray-600 mt-1">Monitor and manage all station activity</p>
          </div>
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add Station</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Active Stations</p>
              <Monitor className="h-8 w-8 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{activeStations}/{stations.length}</p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round((activeStations / stations.length) * 100)}% operational
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Avg Utilization</p>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{Math.round(avgUtilization)}%</p>
            <p className="text-xs text-gray-500 mt-1">
              {avgUtilization >= 80 ? 'High traffic' : avgUtilization >= 50 ? 'Moderate' : 'Low traffic'}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Today's Transactions</p>
              <Check className="h-8 w-8 text-purple-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{totalTransactions}</p>
            <p className="text-xs text-gray-500 mt-1">
              Across all stations
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Unstaffed Stations</p>
              <AlertCircle className="h-8 w-8 text-orange-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{unstaffedStations}</p>
            <p className="text-xs text-gray-500 mt-1">
              {unstaffedStations > 0 ? 'Need assignment' : 'All covered'}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Station Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2"
              >
                <option>All</option>
                <option>Front Desk</option>
                <option>Skate Rental</option>
                <option>Food Counter</option>
                <option>Redemption Counter</option>
                <option>Mobile Cart</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2"
              >
                <option>All</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Maintenance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStations.map(station => (
            <div key={station.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Station Header */}
              <div className={`p-4 ${
                station.status === 'Active' ? 'bg-green-50' :
                station.status === 'Maintenance' ? 'bg-orange-50' :
                'bg-gray-50'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{station.stationName}</h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    station.status === 'Active' ? 'bg-green-100 text-green-800' :
                    station.status === 'Maintenance' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {station.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{station.stationType} • {station.stationCode}</p>
              </div>

              {/* Station Body */}
              <div className="p-4 space-y-4">
                {/* Employee Assignment */}
                {station.assignedEmployee ? (
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{station.assignedEmployee.name}</p>
                      <p className="text-xs text-gray-500">
                        {station.shiftStart && new Date(station.shiftStart).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {station.shiftEnd && new Date(station.shiftEnd).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3 text-orange-600">
                    <AlertCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">No employee assigned</span>
                  </div>
                )}

                {/* Metrics */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Utilization</span>
                    <span className="font-semibold text-gray-900">{station.currentUtilization}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        station.currentUtilization >= 80 ? 'bg-red-500' :
                        station.currentUtilization >= 50 ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${station.currentUtilization}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Transactions</p>
                    <p className="text-lg font-semibold text-gray-900">{station.todayTransactions}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Avg Service</p>
                    <p className="text-lg font-semibold text-gray-900">{Math.round(station.avgServiceTime / 60)}m</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 pt-2">
                  <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 text-sm flex items-center justify-center space-x-1">
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 text-sm">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredStations.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Monitor className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Stations Found</h3>
            <p className="text-gray-600">Try adjusting your filters or add a new station.</p>
          </div>
        )}
      </div>
    </div>
  );
}

