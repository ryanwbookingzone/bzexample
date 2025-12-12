'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Timesheet {
  id: string;
  employee: string;
  project: string;
  task: string;
  date: string;
  hours: number;
  billable: boolean;
  status: string;
}

export default function TimesheetsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTimesheet, setEditingTimesheet] = useState<Timesheet | null>(null);

  const [timesheets, setTimesheets] = useState<Timesheet[]>([
    {
      id: '1',
      employee: 'John Smith',
      project: 'Grand Stadium Renovation',
      task: 'Foundation Inspection',
      date: '2025-11-19',
      hours: 8,
      billable: true,
      status: 'Approved',
    },
    {
      id: '2',
      employee: 'Sarah Johnson',
      project: 'Hotel Wing Expansion',
      task: 'Electrical Wiring - Floor 3',
      date: '2025-11-19',
      hours: 6.5,
      billable: true,
      status: 'Pending',
    },
    {
      id: '3',
      employee: 'Mike Davis',
      project: 'Parking Structure Phase 2',
      task: 'Final Walkthrough',
      date: '2025-11-18',
      hours: 4,
      billable: false,
      status: 'Approved',
    },
  ]);

  const columns = [
    { key: 'employee', label: 'Employee' },
    { key: 'project', label: 'Project' },
    { key: 'task', label: 'Task' },
    { key: 'date', label: 'Date' },
    { key: 'hours', label: 'Hours' },
    {
      key: 'billable',
      label: 'Billable',
      render: (row: Timesheet) => (row.billable ? '✓' : '-'),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Timesheet) => (
        <StatusBadge
          status={row.status}
          variant={row.status === 'Approved' ? 'success' : 'warning'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'employee', label: 'Employee', type: 'text' as const, required: true },
    { name: 'project', label: 'Project', type: 'text' as const, required: true },
    { name: 'task', label: 'Task', type: 'text' as const, required: true },
    { name: 'date', label: 'Date', type: 'date' as const, required: true },
    { name: 'hours', label: 'Hours', type: 'number' as const, required: true },
    {
      name: 'billable',
      label: 'Billable',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'true', label: 'Yes' },
        { value: 'false', label: 'No' },
      ],
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'Approved', label: 'Approved' },
        { value: 'Rejected', label: 'Rejected' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingTimesheet(null);
    setIsModalOpen(true);
  };

  const handleEdit = (timesheet: Timesheet) => {
    setEditingTimesheet(timesheet);
    setIsModalOpen(true);
  };

  const handleDelete = (timesheet: Timesheet) => {
    if (confirm('Delete this timesheet entry?')) {
      setTimesheets(timesheets.filter((t) => t.id !== timesheet.id));
      toast.success('Timesheet deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    const processedData = {
      ...data,
      billable: data.billable === 'true' || data.billable === true,
    };

    if (editingTimesheet) {
      setTimesheets(timesheets.map((t) => (t.id === editingTimesheet.id ? { ...t, ...processedData } : t)));
      toast.success('Timesheet updated successfully');
    } else {
      const newTimesheet: Timesheet = {
        id: Date.now().toString(),
        ...processedData,
      };
      setTimesheets([...timesheets, newTimesheet]);
      toast.success('Timesheet created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Timesheets"
        description="Track employee hours on projects"
        columns={columns}
        data={timesheets}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search timesheets..."
        addButtonLabel="New Timesheet"
      />

      <FormModal
        title={editingTimesheet ? 'Edit Timesheet' : 'New Timesheet'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTimesheet ? { ...editingTimesheet, billable: editingTimesheet.billable.toString() } : {}}
      />
    </>
  );
}

