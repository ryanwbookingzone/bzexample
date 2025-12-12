'use client';

import { useState } from 'react';
import { MapPin, TrendingUp, DollarSign, Users, Calendar, ArrowUpDown } from 'lucide-react';
import { Card, Badge } from '@/shared/components/ui';

interface Venue {
  id: string;
  name: string;
  location: string;
  status: 'open' | 'closed' | 'busy';
  revenue: number;
  bookings: number;
  capacity: number;
  occupancy: number;
  staff: number;
  alerts?: number;
}

type SortField = 'name' | 'status' | 'revenue' | 'bookings' | 'capacity' | 'occupancy' | 'staff';
type SortDirection = 'asc' | 'desc';

export default function MultiVenuePage() {
  const [venues] = useState<Venue[]>([
    {
      id: '1',
      name: 'Downtown Location',
      location: '123 Main St, Downtown',
      status: 'busy',
      revenue: 12450,
      bookings: 45,
      capacity: 200,
      occupancy: 85,
      staff: 15,
      alerts: 2,
    },
    {
      id: '2',
      name: 'Westside Location',
      location: '456 West Ave, Westside',
      status: 'open',
      revenue: 8230,
      bookings: 32,
      capacity: 150,
      occupancy: 62,
      staff: 12,
    },
    {
      id: '3',
      name: 'Northpoint Location',
      location: '789 North Blvd, Northpoint',
      status: 'open',
      revenue: 9870,
      bookings: 38,
      capacity: 180,
      occupancy: 71,
      staff: 14,
      alerts: 1,
    },
    {
      id: '4',
      name: 'Southgate Location',
      location: '321 South Dr, Southgate',
      status: 'closed',
      revenue: 0,
      bookings: 0,
      capacity: 120,
      occupancy: 0,
      staff: 0,
    },
  ]);

  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const totalStats = {
    revenue: venues.reduce((sum, v) => sum + v.revenue, 0),
    bookings: venues.reduce((sum, v) => sum + v.bookings, 0),
    avgOccupancy: Math.round(
      venues.filter((v) => v.status !== 'closed').reduce((sum, v) => sum + v.occupancy, 0) /
        venues.filter((v) => v.status !== 'closed').length
    ),
    totalStaff: venues.reduce((sum, v) => sum + v.staff, 0),
  };

  const getStatusBadge = (status: Venue['status']) => {
    const variants = {
      open: { variant: 'success' as const, label: 'OPEN' },
      closed: { variant: 'default' as const, label: 'CLOSED' },
      busy: { variant: 'warning' as const, label: 'BUSY' },
    };
    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedVenues = [...venues].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    if (sortField === 'status') {
      const statusOrder = { closed: 0, open: 1, busy: 2 };
      aValue = statusOrder[a.status];
      bValue = statusOrder[b.status];
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
          <MapPin className="h-8 w-8 text-primary-600" />
          Multi-Venue Dashboard
        </h1>
        <p className="text-gray-600 mt-1">Real-time overview of all locations</p>
      </div>

      {/* Global Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Revenue</div>
            <DollarSign className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">
            ${totalStats.revenue.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
            <TrendingUp className="h-4 w-4" />
            +12.5%
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Bookings</div>
            <Calendar className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{totalStats.bookings}</div>
          <div className="flex items-center gap-1 mt-2 text-sm text-blue-600">
            <TrendingUp className="h-4 w-4" />
            +8.3%
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Avg Occupancy</div>
            <Users className="h-5 w-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{totalStats.avgOccupancy}%</div>
          <div className="text-sm text-gray-600 mt-2">Across all venues</div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Total Staff</div>
            <Users className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{totalStats.totalStaff}</div>
          <div className="text-sm text-gray-600 mt-2">On duty now</div>
        </Card>
      </div>

      {/* Pivot Table / Matrix View */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th 
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-2">
                    Venue
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center gap-2">
                    Status
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-right text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('revenue')}
                >
                  <div className="flex items-center justify-end gap-2">
                    Revenue Today
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-right text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('bookings')}
                >
                  <div className="flex items-center justify-end gap-2">
                    Bookings
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-right text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('capacity')}
                >
                  <div className="flex items-center justify-end gap-2">
                    Capacity
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-right text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('staff')}
                >
                  <div className="flex items-center justify-end gap-2">
                    Staff On Duty
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('occupancy')}
                >
                  <div className="flex items-center gap-2">
                    Occupancy
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                  Alerts
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {sortedVenues.map((venue) => (
                <tr 
                  key={venue.id} 
                  className={`hover:bg-gray-50 transition-colors ${
                    venue.status === 'busy' ? 'bg-orange-50' : ''
                  } ${venue.alerts ? 'bg-red-50' : ''}`}
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{venue.name}</div>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <MapPin className="h-3 w-3" />
                        {venue.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(venue.status)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="text-lg font-bold text-green-600">
                      ${venue.revenue.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="text-lg font-bold text-blue-600">
                      {venue.bookings}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="text-lg font-bold text-purple-600">
                      {venue.capacity}
                    </div>
                    <div className="text-xs text-gray-500">guests</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="text-lg font-bold text-indigo-600">
                      {venue.staff}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-gray-900">{venue.occupancy}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden w-32">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            venue.occupancy > 80
                              ? 'bg-red-500'
                              : venue.occupancy > 60
                              ? 'bg-orange-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${venue.occupancy}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {venue.alerts && venue.alerts > 0 ? (
                      <Badge variant="error" size="sm">
                        {venue.alerts}
                      </Badge>
                    ) : (
                      <span className="text-gray-400 text-sm">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded text-xs font-medium text-gray-700 transition-colors">
                        Details
                      </button>
                      <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded text-xs font-medium text-gray-700 transition-colors">
                        Reports
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {/* Totals Row */}
              <tr className="bg-gray-100 font-bold">
                <td className="px-6 py-4 text-gray-900">TOTALS</td>
                <td className="px-6 py-4"></td>
                <td className="px-6 py-4 text-right text-green-700">
                  ${totalStats.revenue.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right text-blue-700">
                  {totalStats.bookings}
                </td>
                <td className="px-6 py-4 text-right text-purple-700">
                  {venues.reduce((sum, v) => sum + v.capacity, 0)}
                </td>
                <td className="px-6 py-4 text-right text-indigo-700">
                  {totalStats.totalStaff}
                </td>
                <td className="px-6 py-4">
                  <div className="text-gray-900">
                    {totalStats.avgOccupancy}% avg
                  </div>
                </td>
                <td className="px-6 py-4 text-center text-red-700">
                  {venues.reduce((sum, v) => sum + (v.alerts || 0), 0)}
                </td>
                <td className="px-6 py-4"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
