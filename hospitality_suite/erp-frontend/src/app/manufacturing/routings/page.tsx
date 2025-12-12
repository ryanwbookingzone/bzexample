'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Routing {
  id: string;
  routingCode: string;
  product: string;
  operation: string;
  workstation: string;
  setupTime: number;
  runTime: number;
  status: string;
}

export default function RoutingsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRouting, setEditingRouting] = useState<Routing | null>(null);

  const [routings, setRoutings] = useState<Routing[]>([
    {
      id: '1',
      routingCode: 'RT-001',
      product: 'Custom Furniture Set',
      operation: 'Cut Wood',
      workstation: 'Cutting Station 1',
      setupTime: 30,
      runTime: 120,
      status: 'Active',
    },
    {
      id: '2',
      routingCode: 'RT-002',
      product: 'Custom Furniture Set',
      operation: 'Assembly',
      workstation: 'Assembly Line A',
      setupTime: 15,
      runTime: 180,
      status: 'Active',
    },
    {
      id: '3',
      routingCode: 'RT-003',
      product: 'Custom Furniture Set',
      operation: 'Finishing',
      workstation: 'Paint Booth B',
      setupTime: 20,
      runTime: 90,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'routingCode', label: 'Routing Code' },
    { key: 'product', label: 'Product' },
    { key: 'operation', label: 'Operation' },
    { key: 'workstation', label: 'Workstation' },
    {
      key: 'setupTime',
      label: 'Setup Time',
      render: (row: Routing) => `${row.setupTime} min`,
    },
    {
      key: 'runTime',
      label: 'Run Time',
      render: (row: Routing) => `${row.runTime} min`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Routing) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'routingCode', label: 'Routing Code', type: 'text' as const, required: true },
    { name: 'product', label: 'Product', type: 'text' as const, required: true },
    { name: 'operation', label: 'Operation', type: 'text' as const, required: true },
    { name: 'workstation', label: 'Workstation', type: 'text' as const, required: true },
    { name: 'setupTime', label: 'Setup Time (minutes)', type: 'number' as const, required: true },
    { name: 'runTime', label: 'Run Time (minutes)', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingRouting(null);
    setIsModalOpen(true);
  };

  const handleEdit = (routing: Routing) => {
    setEditingRouting(routing);
    setIsModalOpen(true);
  };

  const handleDelete = (routing: Routing) => {
    if (confirm(`Delete routing ${routing.routingCode}?`)) {
      setRoutings(routings.filter((r) => r.id !== routing.id));
      toast.success('Routing deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingRouting) {
      setRoutings(routings.map((r) => (r.id === editingRouting.id ? { ...r, ...data } : r)));
      toast.success('Routing updated successfully');
    } else {
      const newRouting: Routing = {
        id: Date.now().toString(),
        ...data,
      };
      setRoutings([...routings, newRouting]);
      toast.success('Routing created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Routings"
        description="Manage manufacturing process routings"
        columns={columns}
        data={routings}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search routings..."
        addButtonLabel="New Routing"
      />

      <FormModal
        title={editingRouting ? 'Edit Routing' : 'New Routing'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingRouting || {}}
      />
    </>
  );
}

