'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Milestone {
  id: string;
  milestoneName: string;
  project: string;
  dueDate: string;
  completedDate: string;
  paymentDue: number;
  status: string;
}

export default function MilestonesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<Milestone | null>(null);

  const [milestones, setMilestones] = useState<Milestone[]>([
    {
      id: '1',
      milestoneName: 'Foundation Complete',
      project: 'Grand Stadium Renovation',
      dueDate: '2025-03-31',
      completedDate: '2025-03-28',
      paymentDue: 500000,
      status: 'Completed',
    },
    {
      id: '2',
      milestoneName: 'Structural Framing',
      project: 'Hotel Wing Expansion',
      dueDate: '2025-12-15',
      completedDate: '',
      paymentDue: 450000,
      status: 'In Progress',
    },
    {
      id: '3',
      milestoneName: 'Final Inspection',
      project: 'Parking Structure Phase 2',
      dueDate: '2025-02-28',
      completedDate: '2025-02-26',
      paymentDue: 320000,
      status: 'Completed',
    },
  ]);

  const columns = [
    { key: 'milestoneName', label: 'Milestone' },
    { key: 'project', label: 'Project' },
    { key: 'dueDate', label: 'Due Date' },
    { key: 'completedDate', label: 'Completed' },
    {
      key: 'paymentDue',
      label: 'Payment Due',
      render: (row: Milestone) => `$${(row.paymentDue / 1000).toFixed(0)}K`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Milestone) => (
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
    { name: 'milestoneName', label: 'Milestone Name', type: 'text' as const, required: true },
    { name: 'project', label: 'Project', type: 'text' as const, required: true },
    { name: 'dueDate', label: 'Due Date', type: 'date' as const, required: true },
    { name: 'completedDate', label: 'Completed Date', type: 'date' as const },
    { name: 'paymentDue', label: 'Payment Due', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Not Started', label: 'Not Started' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingMilestone(null);
    setIsModalOpen(true);
  };

  const handleEdit = (milestone: Milestone) => {
    setEditingMilestone(milestone);
    setIsModalOpen(true);
  };

  const handleDelete = (milestone: Milestone) => {
    if (confirm(`Delete milestone ${milestone.milestoneName}?`)) {
      setMilestones(milestones.filter((m) => m.id !== milestone.id));
      toast.success('Milestone deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingMilestone) {
      setMilestones(milestones.map((m) => (m.id === editingMilestone.id ? { ...m, ...data } : m)));
      toast.success('Milestone updated successfully');
    } else {
      const newMilestone: Milestone = {
        id: Date.now().toString(),
        completedDate: '',
        ...data,
      };
      setMilestones([...milestones, newMilestone]);
      toast.success('Milestone created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Project Milestones"
        description="Track project milestones and payment schedules"
        columns={columns}
        data={milestones}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search milestones..."
        addButtonLabel="New Milestone"
      />

      <FormModal
        title={editingMilestone ? 'Edit Milestone' : 'New Milestone'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingMilestone || {}}
      />
    </>
  );
}

