'use client';

import { useState } from 'react';
import { Plus, Download, Calendar, Users, DollarSign, MapPin, Clock, AlertCircle, ExternalLink } from 'lucide-react';
import { useEvents, type Event } from '@/lib/hooks/useEvents';
import { Badge, Button, SearchInput, FilterDropdown, EmptyState, Skeleton } from '@/shared/components/ui';
import { DataTable } from '@/shared/components/data-display/DataTable';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { downloadCSV } from '@/lib/export-utils';

export default function EventsPage() {
  const router = useRouter();
  const { events, isLoading, error, mutate } = useEvents();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [typeFilter, setTypeFilter] = useState<string[]>([]);

  const filteredEvents = events?.filter((event) => {
    const matchesSearch =
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter.length === 0 || statusFilter.includes(event.status);
    const matchesType = typeFilter.length === 0 || typeFilter.includes(event.type);

    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    total: events?.length || 0,
    upcoming: events?.filter((e) => new Date(e.start_date) > new Date() && e.status !== 'cancelled').length || 0,
    totalRevenue: events?.reduce((sum, e) => sum + e.total_amount, 0) || 0,
    pendingBalance: events?.reduce((sum, e) => sum + e.balance_due, 0) || 0,
  };

  const handleExport = () => {
    if (!filteredEvents) return;
    downloadCSV(filteredEvents, 'events', ['id', 'name', 'type', 'customer_name', 'start_date', 'attendees', 'total_amount', 'status']);
    toast.success('Events exported!');
  };

  const columns = [
    {
      key: 'name',
      header: 'Event',
      sortable: true,
      render: (value: string, row: Event) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Users className="h-3 w-3" />
            <span>{row?.customer_name || 'N/A'}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (value: string) => {
        const colors: Record<string, string> = {
          birthday: 'bg-pink-100 text-pink-700',
          corporate: 'bg-blue-100 text-blue-700',
          wedding: 'bg-purple-100 text-purple-700',
          party: 'bg-green-100 text-green-700',
          tournament: 'bg-orange-100 text-orange-700',
          other: 'bg-gray-100 text-gray-700',
        };
        return (
          <span className={`px-2 py-1 rounded text-xs font-medium ${colors[value] || colors.other}`}>
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </span>
        );
      },
    },
    {
      key: 'start_date',
      header: 'Date & Time',
      sortable: true,
      render: (value: string, row: Event) => {
        const start = new Date(value);
        const end = new Date(row.end_date);
        return (
          <div className="text-sm">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-gray-400" />
              <span>{start.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Clock className="h-3 w-3" />
              <span>{start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        );
      },
    },
    {
      key: 'venue',
      header: 'Venue',
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm">
          <MapPin className="h-3 w-3 text-gray-400" />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: 'attendees',
      header: 'Guests',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4 text-gray-400" />
          <span className="font-medium">{value}</span>
        </div>
      ),
    },
    {
      key: 'total_amount',
      header: 'Revenue',
      sortable: true,
      render: (value: number, row: Event) => (
        <div>
          <div className="flex items-center gap-1 font-medium text-green-600">
            <DollarSign className="h-4 w-4" />
            <span>{value.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          {row.balance_due > 0 && (
            <div className="flex items-center gap-1 text-xs text-orange-600 mt-1">
              <AlertCircle className="h-3 w-3" />
              <span>${row.balance_due.toFixed(2)} due</span>
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'default' | 'error'> = {
          draft: 'default',
          confirmed: 'success',
          in_progress: 'info',
          completed: 'success',
          cancelled: 'error',
        };
        return <Badge variant={variants[value] || 'default'}>{value.replace('_', ' ')}</Badge>;
      },
    },
  ];

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Error loading events</p>
          <p className="text-red-600 text-sm mt-1">{error.message}</p>
          <Button variant="danger" onClick={() => mutate()} className="mt-3">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Quick Access Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-600 text-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">🚀 Check out the Unified Operations View</h3>
            <p className="text-sm text-purple-100 mt-1">See events alongside waitlist and venue maps for complete operational visibility</p>
          </div>
          <Button
            variant="outline"
            onClick={() => router.push('/unified-operations')}
            className="bg-white text-purple-600 hover:bg-purple-50 border-0"
            leftIcon={<ExternalLink className="h-4 w-4" />}
          >
            Open Unified View
          </Button>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Events</h1>
          <p className="text-gray-600 mt-1">Manage parties, corporate events, and special occasions</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
            Create Event
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Total Events</div>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.total}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Upcoming</div>
            <Clock className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.upcoming}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Total Revenue</div>
            <DollarSign className="h-5 w-5 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-green-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-24" /> : `$${stats.totalRevenue.toLocaleString()}`}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Balance Due</div>
            <AlertCircle className="h-5 w-5 text-orange-500" />
          </div>
          <div className="text-2xl font-bold text-orange-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-24" /> : `$${stats.pendingBalance.toLocaleString()}`}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search by event name, customer, or venue..."
            />
          </div>
          <div className="flex gap-2">
            <FilterDropdown
              label="Status"
              options={[
                { value: 'draft', label: 'Draft' },
                { value: 'confirmed', label: 'Confirmed' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
              ]}
              selected={statusFilter}
              onChange={setStatusFilter}
            />
            <FilterDropdown
              label="Type"
              options={[
                { value: 'birthday', label: 'Birthday' },
                { value: 'corporate', label: 'Corporate' },
                { value: 'wedding', label: 'Wedding' },
                { value: 'party', label: 'Party' },
                { value: 'tournament', label: 'Tournament' },
                { value: 'other', label: 'Other' },
              ]}
              selected={typeFilter}
              onChange={setTypeFilter}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        {isLoading ? (
          <div className="p-8 space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : filteredEvents && filteredEvents.length > 0 ? (
          <DataTable
            columns={columns}
            data={filteredEvents}
            zebraStripes
            hoverable
          />
        ) : (
          <EmptyState
            icon={<Calendar className="h-12 w-12" />}
            title="No events found"
            description={searchTerm || statusFilter.length > 0 || typeFilter.length > 0
              ? "Try adjusting your filters"
              : "Get started by creating your first event"
            }
            action={{
              label: 'Create Event',
              onClick: () => toast('Create event dialog would open here'),
            }}
          />
        )}
      </div>
    </div>
  );
}
