'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Schedule {
  id: string;
  productionOrder: string;
  workstation: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number;
  status: string;
}

export default function SchedulePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);

  const [schedules, setSchedules] = useState<Schedule[]>([
    {
      id: '1',
      productionOrder: 'PRO-2025-001',
      workstation: 'Assembly Line A',
      scheduledDate: '2025-11-20',
      scheduledTime: '08:00',
      duration: 180,
      status: 'Scheduled',
    },
    {
      id: '2',
      productionOrder: 'PRO-2025-002',
      workstation: 'Cutting Station 1',
      scheduledDate: '2025-11-19',
      scheduledTime: '09:00',
      duration: 120,
      status: 'In Progress',
    },
    {
      id: '3',
      productionOrder: 'PRO-2025-003',
      workstation: 'Paint Booth A',
      scheduledDate: '2025-11-18',
      scheduledTime: '10:00',
      duration: 90,
      status: 'Completed',
    },
  ]);

  const columns = [
    { key: 'productionOrder', label: 'Production Order' },
    { key: 'workstation', label: 'Workstation' },
    { key: 'scheduledDate', label: 'Date' },
    { key: 'scheduledTime', label: 'Time' },
    {
      key: 'duration',
      label: 'Duration',
      render: (row: Schedule) => `${row.duration} min`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Schedule) => (
        <StatusBadge
          status={row.status}
          variant={
            row.status === 'Completed'
              ? 'success'
              : row.status === 'In Progress'
              ? 'warning'
              : 'neutral'
          }
        />
      ),
    },
  ];

  const formFields = [
    { name: 'productionOrder', label: 'Production Order', type: 'text' as const, required: true },
    { name: 'workstation', label: 'Workstation', type: 'text' as const, required: true },
    { name: 'scheduledDate', label: 'Scheduled Date', type: 'date' as const, required: true },
    { name: 'scheduledTime', label: 'Scheduled Time', type: 'time' as const, required: true },
    { name: 'duration', label: 'Duration (minutes)', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Scheduled', label: 'Scheduled' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingSchedule(null);
    setIsModalOpen(true);
  };

  const handleEdit = (schedule: Schedule) => {
    setEditingSchedule(schedule);
    setIsModalOpen(true);
  };

  const handleDelete = (schedule: Schedule) => {
    if (confirm('Delete this schedule entry?')) {
      setSchedules(schedules.filter((s) => s.id !== schedule.id));
      toast.success('Schedule deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingSchedule) {
      setSchedules(schedules.map((s) => (s.id === editingSchedule.id ? { ...s, ...data } : s)));
      toast.success('Schedule updated successfully');
    } else {
      const newSchedule: Schedule = {
        id: Date.now().toString(),
        ...data,
      };
      setSchedules([...schedules, newSchedule]);
      toast.success('Schedule created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Production Schedule"
        description="Manage manufacturing production schedule"
        columns={columns}
        data={schedules}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search schedule..."
        addButtonLabel="New Schedule"
      />

      <FormModal
        title={editingSchedule ? 'Edit Schedule' : 'New Schedule'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingSchedule || {}}
      />
    </>
  );
}

