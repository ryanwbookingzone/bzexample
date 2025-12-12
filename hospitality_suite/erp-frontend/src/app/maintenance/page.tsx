'use client';

import { useState } from 'react';
import { Plus, Download, AlertTriangle, Clock, CheckCircle, Wrench } from 'lucide-react';
import { useMaintenance, type MaintenanceTicket } from '@/lib/hooks/useMaintenance';
import { Badge, Button, SearchInput, FilterDropdown, EmptyState, Skeleton } from '@/shared/components/ui';
import { DataTable } from '@/shared/components/data-display/DataTable';
import toast from 'react-hot-toast';
import { downloadCSV } from '@/lib/export-utils';

export default function MaintenancePage() {
  const { tickets, isLoading, error, mutate } = useMaintenance();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<string[]>([]);

  const filteredTickets = tickets?.filter((ticket) => {
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter.length === 0 || statusFilter.includes(ticket.status);
    const matchesPriority = priorityFilter.length === 0 || priorityFilter.includes(ticket.priority);

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const stats = {
    total: tickets?.length || 0,
    open: tickets?.filter((t) => t.status === 'open').length || 0,
    inProgress: tickets?.filter((t) => t.status === 'in_progress').length || 0,
    urgent: tickets?.filter((t) => t.priority === 'urgent').length || 0,
  };

  const handleExport = () => {
    if (!filteredTickets) return;
    downloadCSV(filteredTickets, 'maintenance', ['id', 'title', 'priority', 'status', 'category', 'location', 'reported_by', 'assigned_to']);
    toast.success('Maintenance tickets exported!');
  };

  const columns = [
    {
      key: 'id',
      header: 'Ticket ID',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono text-sm font-medium">{value}</span>
      ),
    },
    {
      key: 'title',
      header: 'Issue',
      sortable: true,
      render: (value: string, row: MaintenanceTicket) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500 mt-1">{row.location}</div>
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      sortable: true,
      render: (value: string) => {
        const variants: Record<string, { variant: 'error' | 'warning' | 'info' | 'default'; icon: typeof AlertTriangle }> = {
          urgent: { variant: 'error', icon: AlertTriangle },
          high: { variant: 'warning', icon: AlertTriangle },
          medium: { variant: 'info', icon: Clock },
          low: { variant: 'default', icon: Clock },
        };
        const config = variants[value] || variants.medium;
        const Icon = config.icon;
        return (
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4" />
            <Badge variant={config.variant}>{value.toUpperCase()}</Badge>
          </div>
        );
      },
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (value: string) => {
        const colors: Record<string, string> = {
          equipment: 'bg-blue-100 text-blue-700',
          facility: 'bg-green-100 text-green-700',
          safety: 'bg-red-100 text-red-700',
          cleaning: 'bg-purple-100 text-purple-700',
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
      key: 'reported_by',
      header: 'Reported By',
      render: (value: string) => (
        <span className="text-sm">{value}</span>
      ),
    },
    {
      key: 'assigned_to',
      header: 'Assigned To',
      render: (value: string) => (
        <span className="text-sm">{value || <span className="text-gray-400">Unassigned</span>}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => {
        const variants: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
          open: 'warning',
          in_progress: 'info',
          completed: 'success',
          cancelled: 'default',
        };
        return <Badge variant={variants[value] || 'default'}>{value.replace('_', ' ')}</Badge>;
      },
    },
    {
      key: 'reported_date',
      header: 'Reported',
      sortable: true,
      render: (value: string) => {
        const date = new Date(value);
        const now = new Date();
        const diffHours = Math.floor((now.getTime() - date.getTime()) / 3600000);
        
        if (diffHours < 1) return <span className="text-sm text-red-600 font-medium">Just now</span>;
        if (diffHours < 24) return <span className="text-sm">{diffHours}h ago</span>;
        return <span className="text-sm">{date.toLocaleDateString()}</span>;
      },
    },
  ];

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Error loading maintenance tickets</p>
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Maintenance</h1>
          <p className="text-gray-600 mt-1">Track and manage facility maintenance requests</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
            Create Ticket
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Total Tickets</div>
            <Wrench className="h-5 w-5 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.total}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Open</div>
            <Clock className="h-5 w-5 text-orange-500" />
          </div>
          <div className="text-2xl font-bold text-orange-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.open}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">In Progress</div>
            <CheckCircle className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.inProgress}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Urgent</div>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-red-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.urgent}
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
              placeholder="Search by title, location, or category..."
            />
          </div>
          <div className="flex gap-2">
            <FilterDropdown
              label="Status"
              options={[
                { value: 'open', label: 'Open' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
              ]}
              selected={statusFilter}
              onChange={setStatusFilter}
            />
            <FilterDropdown
              label="Priority"
              options={[
                { value: 'urgent', label: 'Urgent' },
                { value: 'high', label: 'High' },
                { value: 'medium', label: 'Medium' },
                { value: 'low', label: 'Low' },
              ]}
              selected={priorityFilter}
              onChange={setPriorityFilter}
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
        ) : filteredTickets && filteredTickets.length > 0 ? (
          <DataTable
            columns={columns}
            data={filteredTickets}
            zebraStripes
            hoverable
          />
        ) : (
          <EmptyState
            icon={<Wrench className="h-12 w-12" />}
            title="No maintenance tickets found"
            description={searchTerm || statusFilter.length > 0 || priorityFilter.length > 0
              ? "Try adjusting your filters"
              : "No active maintenance requests"
            }
            action={{
              label: 'Create Ticket',
              onClick: () => toast('Create ticket dialog would open here'),
            }}
          />
        )}
      </div>
    </div>
  );
}
