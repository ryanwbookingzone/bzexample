'use client';

import { useState } from 'react';
import { UserPlus, Download, Mail, Phone, Star, TrendingUp, DollarSign, Calendar } from 'lucide-react';
import { useCustomers, type Customer } from '@/lib/hooks/useCustomers';
import { Badge, Button, SearchInput, FilterDropdown, EmptyState, Skeleton } from '@/shared/components/ui';
import { DataTable } from '@/shared/components/data-display/DataTable';
import toast from 'react-hot-toast';
import { downloadCSV } from '@/lib/export-utils';

export default function CustomersPage() {
  const { customers, isLoading, error, mutate } = useCustomers();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);

  // Filter customers
  const filteredCustomers = customers?.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter.length === 0 || statusFilter.includes(customer.status);

    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: customers?.length || 0,
    vip: customers?.filter((c) => c.status === 'vip').length || 0,
    totalRevenue: customers?.reduce((sum, c) => sum + c.total_spent, 0) || 0,
    avgSpending: customers && customers.length > 0
      ? customers.reduce((sum, c) => sum + c.total_spent, 0) / customers.length
      : 0,
  };

  // Export handler
  const handleExport = () => {
    if (!filteredCustomers) return;
    downloadCSV(filteredCustomers, 'customers', ['id', 'name', 'email', 'phone', 'status', 'total_bookings', 'total_spent', 'loyalty_points']);
    toast.success('Customers exported!');
  };

  // Table columns
  const columns = [
    {
      key: 'name',
      header: 'Customer',
      sortable: true,
      render: (value: string, row: Customer) => (
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium">{value}</span>
            {row?.status === 'vip' && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />}
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
            <div className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              <span>{row?.email || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              <span>{row?.phone || 'N/A'}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'total_bookings',
      header: 'Bookings',
      sortable: true,
      render: (value: number) => (
        <span className="font-medium text-blue-600">{value}</span>
      ),
    },
    {
      key: 'total_spent',
      header: 'Total Spent',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-1 font-medium text-green-600">
          <DollarSign className="h-4 w-4" />
          <span>{value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      ),
    },
    {
      key: 'loyalty_points',
      header: 'Points',
      sortable: true,
      render: (value: number) => (
        <span className="font-mono text-sm font-medium text-purple-600">{value.toLocaleString()}</span>
      ),
    },
    {
      key: 'last_visit',
      header: 'Last Visit',
      sortable: true,
      render: (value: string) =>
        value ? (
          <div className="flex items-center gap-1 text-sm">
            <Calendar className="h-3 w-3 text-gray-400" />
            <span>{new Date(value).toLocaleDateString()}</span>
          </div>
        ) : (
          <span className="text-gray-400">Never</span>
        ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => {
        const variants: Record<string, 'success' | 'warning' | 'default'> = {
          vip: 'warning',
          active: 'success',
          inactive: 'default',
        };
        const displayValue = value ? String(value).toUpperCase() : 'N/A';
        return <Badge variant={variants[value] || 'default'}>{displayValue}</Badge>;
      },
    },
  ];

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Error loading customers</p>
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
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600 mt-1">Manage your customer database and relationships</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="primary" leftIcon={<UserPlus className="h-4 w-4" />}>
            Add Customer
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Total Customers</div>
            <UserPlus className="h-5 w-5 text-gray-400" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mt-2">
            {isLoading ? <Skeleton className="h-8 w-20" /> : stats.total}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">VIP Members</div>
            <Star className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="text-2xl font-bold text-yellow-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.vip}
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
            <div className="text-sm text-gray-600">Avg. Spending</div>
            <TrendingUp className="h-5 w-5 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-blue-600 mt-2">
            {isLoading ? <Skeleton className="h-8 w-20" /> : `$${stats.avgSpending.toFixed(0)}`}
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
              placeholder="Search by name, email, or phone..."
            />
          </div>
          <FilterDropdown
            label="Status"
            options={[
              { value: 'vip', label: 'VIP' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
            ]}
            selected={statusFilter}
            onChange={setStatusFilter}
          />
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
        ) : filteredCustomers && filteredCustomers.length > 0 ? (
          <DataTable
            columns={columns}
            data={filteredCustomers}
            zebraStripes
            hoverable
          />
        ) : (
          <EmptyState
            icon={<UserPlus className="h-12 w-12" />}
            title="No customers found"
            description={searchTerm || statusFilter.length > 0
              ? "Try adjusting your filters"
              : "Get started by adding your first customer"
            }
            action={{
              label: 'Add Customer',
              onClick: () => toast('Add customer dialog would open here'),
            }}
          />
        )}
      </div>
    </div>
  );
}

