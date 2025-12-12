'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Workstation {
  id: string;
  workstationName: string;
  department: string;
  capacity: number;
  currentLoad: number;
  efficiency: number;
  status: string;
}

export default function WorkstationsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorkstation, setEditingWorkstation] = useState<Workstation | null>(null);

  const [workstations, setWorkstations] = useState<Workstation[]>([
    {
      id: '1',
      workstationName: 'Assembly Line A',
      department: 'Furniture',
      capacity: 100,
      currentLoad: 75,
      efficiency: 92,
      status: 'Operational',
    },
    {
      id: '2',
      workstationName: 'Cutting Station 1',
      department: 'Woodworking',
      capacity: 50,
      currentLoad: 45,
      efficiency: 88,
      status: 'Operational',
    },
    {
      id: '3',
      workstationName: 'Paint Booth B',
      department: 'Finishing',
      capacity: 30,
      currentLoad: 0,
      efficiency: 0,
      status: 'Maintenance',
    },
  ]);

  const columns = [
    { key: 'workstationName', label: 'Workstation' },
    { key: 'department', label: 'Department' },
    {
      key: 'capacity',
      label: 'Capacity',
      render: (row: Workstation) => `${row.currentLoad} / ${row.capacity}`,
    },
    {
      key: 'efficiency',
      label: 'Efficiency',
      render: (row: Workstation) => `${row.efficiency}%`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Workstation) => (
        <StatusBadge
          status={row.status}
          variant={row.status === 'Operational' ? 'success' : 'warning'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'workstationName', label: 'Workstation Name', type: 'text' as const, required: true },
    { name: 'department', label: 'Department', type: 'text' as const, required: true },
    { name: 'capacity', label: 'Capacity', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Operational', label: 'Operational' },
        { value: 'Maintenance', label: 'Maintenance' },
        { value: 'Offline', label: 'Offline' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingWorkstation(null);
    setIsModalOpen(true);
  };

  const handleEdit = (workstation: Workstation) => {
    setEditingWorkstation(workstation);
    setIsModalOpen(true);
  };

  const handleDelete = (workstation: Workstation) => {
    if (confirm(`Delete workstation ${workstation.workstationName}?`)) {
      setWorkstations(workstations.filter((w) => w.id !== workstation.id));
      toast.success('Workstation deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingWorkstation) {
      setWorkstations(workstations.map((w) => (w.id === editingWorkstation.id ? { ...w, ...data } : w)));
      toast.success('Workstation updated successfully');
    } else {
      const newWorkstation: Workstation = {
        id: Date.now().toString(),
        currentLoad: 0,
        efficiency: 0,
        ...data,
      };
      setWorkstations([...workstations, newWorkstation]);
      toast.success('Workstation created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Workstations"
        description="Manage manufacturing workstations and capacity"
        columns={columns}
        data={workstations}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search workstations..."
        addButtonLabel="New Workstation"
      />

      <FormModal
        title={editingWorkstation ? 'Edit Workstation' : 'New Workstation'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingWorkstation || {}}
      />
    </>
  );
}

