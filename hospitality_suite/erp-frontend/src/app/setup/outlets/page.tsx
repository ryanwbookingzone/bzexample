'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Outlet {
  id: string;
  outletName: string;
  type: string;
  location: string;
  manager: string;
  capacity: number;
  revenue: number;
  status: string;
}

export default function OutletsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOutlet, setEditingOutlet] = useState<Outlet | null>(null);

  const [outlets, setOutlets] = useState<Outlet[]>([
    {
      id: '1',
      outletName: 'Main Restaurant',
      type: 'Restaurant',
      location: 'Building A - Floor 1',
      manager: 'John Smith',
      capacity: 150,
      revenue: 245000,
      status: 'Active',
    },
    {
      id: '2',
      outletName: 'Rooftop Bar',
      type: 'Bar',
      location: 'Building A - Floor 10',
      manager: 'Sarah Johnson',
      capacity: 80,
      revenue: 189000,
      status: 'Active',
    },
    {
      id: '3',
      outletName: 'Stadium Sports Cafe',
      type: 'Restaurant',
      location: 'Stadium Level 2',
      manager: 'Mike Davis',
      capacity: 200,
      revenue: 312000,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'outletName', label: 'Outlet Name' },
    { key: 'type', label: 'Type' },
    { key: 'location', label: 'Location' },
    { key: 'manager', label: 'Manager' },
    { key: 'capacity', label: 'Capacity' },
    {
      key: 'revenue',
      label: 'Monthly Revenue',
      render: (row: Outlet) => `$${row.revenue.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Outlet) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'outletName', label: 'Outlet Name', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Restaurant', label: 'Restaurant' },
        { value: 'Bar', label: 'Bar' },
        { value: 'Cafe', label: 'Cafe' },
        { value: 'Retail', label: 'Retail' },
        { value: 'Entertainment', label: 'Entertainment' },
      ],
    },
    { name: 'location', label: 'Location', type: 'text' as const, required: true },
    { name: 'manager', label: 'Manager', type: 'text' as const, required: true },
    { name: 'capacity', label: 'Capacity', type: 'number' as const, required: true },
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
    setEditingOutlet(null);
    setIsModalOpen(true);
  };

  const handleEdit = (outlet: Outlet) => {
    setEditingOutlet(outlet);
    setIsModalOpen(true);
  };

  const handleDelete = (outlet: Outlet) => {
    if (confirm(`Delete outlet ${outlet.outletName}?`)) {
      setOutlets(outlets.filter((o) => o.id !== outlet.id));
      toast.success('Outlet deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingOutlet) {
      setOutlets(outlets.map((o) => (o.id === editingOutlet.id ? { ...o, ...data } : o)));
      toast.success('Outlet updated successfully');
    } else {
      const newOutlet: Outlet = {
        id: Date.now().toString(),
        revenue: 0,
        ...data,
      };
      setOutlets([...outlets, newOutlet]);
      toast.success('Outlet created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Outlets"
        description="Manage business locations and outlets"
        columns={columns}
        data={outlets}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search outlets..."
        addButtonLabel="New Outlet"
      />

      <FormModal
        title={editingOutlet ? 'Edit Outlet' : 'New Outlet'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingOutlet || {}}
      />
    </>
  );
}
