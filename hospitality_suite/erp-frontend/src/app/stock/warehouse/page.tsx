'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Warehouse {
  id: string;
  code: string;
  name: string;
  location: string;
  manager: string;
  capacity: number;
  utilization: number;
  status: string;
}

export default function WarehousePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);

  const [warehouses, setWarehouses] = useState<Warehouse[]>([
    {
      id: '1',
      code: 'WH-001',
      name: 'Main Warehouse',
      location: 'Las Vegas, NV',
      manager: 'John Smith',
      capacity: 10000,
      utilization: 7500,
      status: 'Active',
    },
    {
      id: '2',
      code: 'WH-002',
      name: 'North Storage',
      location: 'Reno, NV',
      manager: 'Sarah Johnson',
      capacity: 5000,
      utilization: 3200,
      status: 'Active',
    },
    {
      id: '3',
      code: 'WH-003',
      name: 'South Distribution',
      location: 'Henderson, NV',
      manager: 'Michael Brown',
      capacity: 8000,
      utilization: 6400,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Warehouse Name' },
    { key: 'location', label: 'Location' },
    { key: 'manager', label: 'Manager' },
    {
      key: 'capacity',
      label: 'Capacity',
      render: (row: Warehouse) => `${row.capacity.toLocaleString()} sqft`,
    },
    {
      key: 'utilization',
      label: 'Utilization',
      render: (row: Warehouse) => {
        const percentage = (row.utilization / row.capacity) * 100;
        return `${percentage.toFixed(1)}%`;
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Warehouse) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'code', label: 'Warehouse Code', type: 'text' as const, required: true },
    { name: 'name', label: 'Warehouse Name', type: 'text' as const, required: true },
    { name: 'location', label: 'Location', type: 'text' as const, required: true },
    { name: 'manager', label: 'Manager', type: 'text' as const, required: true },
    { name: 'capacity', label: 'Capacity (sqft)', type: 'number' as const, required: true },
    { name: 'utilization', label: 'Current Utilization (sqft)', type: 'number' as const, required: true },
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
    setEditingWarehouse(null);
    setIsModalOpen(true);
  };

  const handleEdit = (warehouse: Warehouse) => {
    setEditingWarehouse(warehouse);
    setIsModalOpen(true);
  };

  const handleDelete = (warehouse: Warehouse) => {
    if (confirm(`Delete warehouse ${warehouse.name}?`)) {
      setWarehouses(warehouses.filter((w) => w.id !== warehouse.id));
      toast.success('Warehouse deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingWarehouse) {
      setWarehouses(warehouses.map((w) => (w.id === editingWarehouse.id ? { ...w, ...data } : w)));
      toast.success('Warehouse updated successfully');
    } else {
      const newWarehouse: Warehouse = {
        id: Date.now().toString(),
        ...data,
      };
      setWarehouses([...warehouses, newWarehouse]);
      toast.success('Warehouse created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Warehouses"
        description="Manage warehouse locations and capacity"
        columns={columns}
        data={warehouses}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search warehouses..."
        addButtonLabel="New Warehouse"
      />

      <FormModal
        title={editingWarehouse ? 'Edit Warehouse' : 'New Warehouse'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingWarehouse || {}}
      />
    </>
  );
}
