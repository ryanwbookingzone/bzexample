'use client';

import { useState } from 'react';
import { Plus, Search, Filter, Download, UserPlus, Mail, Phone, Clock, DollarSign } from 'lucide-react';
import { useStaff, type Staff } from '@/lib/hooks';
import { Badge, Button, Input, SearchInput, FilterDropdown, EmptyState, Skeleton } from '@/shared/components/ui';
import { DataTable } from '@/shared/components/data-display/DataTable';
import toast from 'react-hot-toast';
import { downloadCSV } from '@/lib/export-utils';

export default function StaffManagementPage() {
  const { staff, isLoading, error, mutate } = useStaff();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [departmentFilter, setDepartmentFilter] = useState<string[]>([]);

  // Filter staff
  const filteredStaff = staff?.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.employee_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter.length === 0 || statusFilter.includes(member.status);
    const matchesDepartment = departmentFilter.length === 0 || departmentFilter.includes(member.department);

    return matchesSearch && matchesStatus && matchesDepartment;
  });

  // Calculate stats
  const stats = {
    total: staff?.length || 0,
    active: staff?.filter((s) => s.status === 'active').length || 0,
    onLeave: staff?.filter((s) => s.status === 'on_leave').length || 0,
    departments: new Set(staff?.map((s) => s.department) || []).size,
  };

  // Export handler
  const handleExport = () => {
    if (!filteredStaff) return;
    downloadCSV(filteredStaff, 'staff', ['employee_id', 'name', 'email', 'phone', 'role', 'department', 'status', 'hire_date']);
    toast.success('Staff list exported!');
  };

  // Table columns
  const columns = [
    {
      key: 'employee_id',
      header: 'Employee ID',
      sortable: true,
      render: (value: string) => (
        <span className="font-mono text-sm font-medium">{value}</span>
      ),
    },
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (value: string, row: Staff) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">{row?.role || 'N/A'}</div>
        </div>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      sortable: true,
    },
    {
      key: 'email',
      header: 'Contact',
      render: (value: string, row: Staff) => (
        <div className="text-sm">
          <div className="flex items-center gap-1">
            <Mail className="h-3 w-3 text-gray-400" />
            <span>{value}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Phone className="h-3 w-3" />
            <span>{row.phone}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'shift_start',
      header: 'Shift',
      render: (value: string, row: Staff) =>
        value && row.shift_end ? (
          <div className="flex items-center gap-1 text-sm">
            <Clock className="h-3 w-3 text-gray-400" />
            <span>{value} - {row.shift_end}</span>
          </div>
        ) : (
          <span className="text-gray-400">Not set</span>
        ),
    },
    {
      key: 'hourly_rate',
      header: 'Rate',
      render: (value: number) =>
        value ? (
          <div className="flex items-center gap-1 text-sm font-medium">
            <DollarSign className="h-3 w-3 text-gray-400" />
            <span>{value.toFixed(2)}/hr</span>
          </div>
        ) : (
          <span className="text-gray-400">N/A</span>
        ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => {
        const variants: Record<string, 'success' | 'warning' | 'default'> = {
          active: 'success',
          on_leave: 'warning',
          inactive: 'default',
        };
        return <Badge variant={variants[value] || 'default'}>{value.replace('_', ' ')}</Badge>;
      },
    },
    {
      key: 'hire_date',
      header: 'Hire Date',
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
  ];

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 font-medium">Error loading staff</p>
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
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-1">Manage your team members and their roles</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExport} leftIcon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="primary" leftIcon={<UserPlus className="h-4 w-4" />}>
            Add Staff
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Total Staff</div>
          <div className="text-2xl font-bold text-gray-900 mt-1">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.total}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Active</div>
          <div className="text-2xl font-bold text-green-600 mt-1">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.active}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">On Leave</div>
          <div className="text-2xl font-bold text-yellow-600 mt-1">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.onLeave}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600">Departments</div>
          <div className="text-2xl font-bold text-blue-600 mt-1">
            {isLoading ? <Skeleton className="h-8 w-16" /> : stats.departments}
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
              placeholder="Search by name, ID, or email..."
            />
          </div>
          <div className="flex gap-2">
            <FilterDropdown
              label="Status"
              options={[
                { value: 'active', label: 'Active' },
                { value: 'on_leave', label: 'On Leave' },
                { value: 'inactive', label: 'Inactive' },
              ]}
              selected={statusFilter}
              onChange={setStatusFilter}
            />
            <FilterDropdown
              label="Department"
              options={[
                { value: 'Operations', label: 'Operations' },
                { value: 'Customer Service', label: 'Customer Service' },
                { value: 'Food & Beverage', label: 'Food & Beverage' },
                { value: 'Entertainment', label: 'Entertainment' },
                { value: 'Facilities', label: 'Facilities' },
              ]}
              selected={departmentFilter}
              onChange={setDepartmentFilter}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        {isLoading ? (
          <div className="p-8 space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : filteredStaff && filteredStaff.length > 0 ? (
          <DataTable
            columns={columns}
            data={filteredStaff}
            zebraStripes
            hoverable
          />
        ) : (
          <EmptyState
            icon={<UserPlus className="h-12 w-12" />}
            title="No staff members found"
            description={searchTerm || statusFilter.length > 0 || departmentFilter.length > 0
              ? "Try adjusting your filters"
              : "Get started by adding your first staff member"
            }
            action={{
              label: 'Add Staff Member',
              onClick: () => toast('Add staff dialog would open here'),
            }}
          />
        )}
      </div>
    </div>
  );
}

