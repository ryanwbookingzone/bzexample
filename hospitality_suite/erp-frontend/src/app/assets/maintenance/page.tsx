'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Maintenance {
  id: string;
  maintenanceNumber: string;
  asset: string;
  type: string;
  scheduledDate: string;
  completedDate: string;
  cost: number;
  technician: string;
  status: string;
}

export default function MaintenancePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaintenance, setEditingMaintenance] = useState<Maintenance | null>(null);

  const [maintenance, setMaintenance] = useState<Maintenance[]>([
    {
      id: '1',
      maintenanceNumber: 'MNT-2025-001',
      asset: 'CNC Machine - Model X500',
      type: 'Preventive',
      scheduledDate: '2025-11-25',
      completedDate: '',
      cost: 1500,
      technician: 'Tech Team A',
      status: 'Scheduled',
    },
    {
      id: '2',
      maintenanceNumber: 'MNT-2025-002',
      asset: 'Forklift - Toyota 8FG',
      type: 'Corrective',
      scheduledDate: '2025-11-15',
      completedDate: '2025-11-15',
      cost: 850,
      technician: 'Tech Team B',
      status: 'Completed',
    },
    {
      id: '3',
      maintenanceNumber: 'MNT-2025-003',
      asset: 'Paint Spray System',
      type: 'Emergency',
      scheduledDate: '2025-11-19',
      completedDate: '',
      cost: 2200,
      technician: 'Tech Team C',
      status: 'In Progress',
    },
  ]);

  const columns = [
    { key: 'maintenanceNumber', label: 'Maintenance #' },
    { key: 'asset', label: 'Asset' },
    { key: 'type', label: 'Type' },
    { key: 'scheduledDate', label: 'Scheduled' },
    { key: 'completedDate', label: 'Completed' },
    {
      key: 'cost',
      label: 'Cost',
      render: (row: Maintenance) => `$${row.cost}`,
    },
    { key: 'technician', label: 'Technician' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Maintenance) => (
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
    { name: 'maintenanceNumber', label: 'Maintenance Number', type: 'text' as const, required: true },
    { name: 'asset', label: 'Asset', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Preventive', label: 'Preventive' },
        { value: 'Corrective', label: 'Corrective' },
        { value: 'Emergency', label: 'Emergency' },
      ],
    },
    { name: 'scheduledDate', label: 'Scheduled Date', type: 'date' as const, required: true },
    { name: 'completedDate', label: 'Completed Date', type: 'date' as const },
    { name: 'cost', label: 'Cost', type: 'number' as const, required: true },
    { name: 'technician', label: 'Technician', type: 'text' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Scheduled', label: 'Scheduled' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingMaintenance(null);
    setIsModalOpen(true);
  };

  const handleEdit = (maint: Maintenance) => {
    setEditingMaintenance(maint);
    setIsModalOpen(true);
  };

  const handleDelete = (maint: Maintenance) => {
    if (confirm(`Delete maintenance ${maint.maintenanceNumber}?`)) {
      setMaintenance(maintenance.filter((m) => m.id !== maint.id));
      toast.success('Maintenance deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingMaintenance) {
      setMaintenance(maintenance.map((m) => (m.id === editingMaintenance.id ? { ...m, ...data } as Maintenance : m)));
      toast.success('Maintenance updated successfully');
    } else {
      const newMaintenance: Maintenance = {
        id: Date.now().toString(),
        maintenanceNumber: data.maintenanceNumber,
        asset: data.asset,
        type: data.type,
        scheduledDate: data.scheduledDate,
        completedDate: data.completedDate || '',
        cost: Number(data.cost),
        technician: data.technician,
        status: data.status,
      };
      setMaintenance([...maintenance, newMaintenance]);
      toast.success('Maintenance created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Asset Maintenance"
        description="Schedule and track asset maintenance activities"
        columns={columns}
        data={maintenance}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search maintenance..."
        addButtonLabel="New Maintenance"
      />

      <FormModal
        title={editingMaintenance ? 'Edit Maintenance' : 'New Maintenance'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingMaintenance || {}}
      />
    </>
  );
}

