'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Depreciation {
  id: string;
  asset: string;
  method: string;
  usefulLife: number;
  salvageValue: number;
  annualDepreciation: number;
  accumulatedDepreciation: number;
  bookValue: number;
  status: string;
}

export default function DepreciationPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDepreciation, setEditingDepreciation] = useState<Depreciation | null>(null);

  const [depreciations, setDepreciations] = useState<Depreciation[]>([
    {
      id: '1',
      asset: 'CNC Machine - Model X500',
      method: 'Straight Line',
      usefulLife: 10,
      salvageValue: 10000,
      annualDepreciation: 11500,
      accumulatedDepreciation: 25000,
      bookValue: 100000,
      status: 'Active',
    },
    {
      id: '2',
      asset: 'Forklift - Toyota 8FG',
      method: 'Declining Balance',
      usefulLife: 8,
      salvageValue: 5000,
      annualDepreciation: 3750,
      accumulatedDepreciation: 7000,
      bookValue: 28000,
      status: 'Active',
    },
    {
      id: '3',
      asset: 'Paint Spray System',
      method: 'Straight Line',
      usefulLife: 12,
      salvageValue: 2000,
      annualDepreciation: 1333,
      accumulatedDepreciation: 6000,
      bookValue: 12000,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'asset', label: 'Asset' },
    { key: 'method', label: 'Method' },
    {
      key: 'usefulLife',
      label: 'Useful Life',
      render: (row: Depreciation) => `${row.usefulLife} years`,
    },
    {
      key: 'salvageValue',
      label: 'Salvage Value',
      render: (row: Depreciation) => `$${(row.salvageValue / 1000).toFixed(0)}K`,
    },
    {
      key: 'annualDepreciation',
      label: 'Annual Depreciation',
      render: (row: Depreciation) => `$${row.annualDepreciation.toLocaleString()}`,
    },
    {
      key: 'bookValue',
      label: 'Book Value',
      render: (row: Depreciation) => `$${(row.bookValue / 1000).toFixed(0)}K`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Depreciation) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'asset', label: 'Asset', type: 'text' as const, required: true },
    {
      name: 'method',
      label: 'Depreciation Method',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Straight Line', label: 'Straight Line' },
        { value: 'Declining Balance', label: 'Declining Balance' },
        { value: 'Sum of Years Digits', label: 'Sum of Years Digits' },
      ],
    },
    { name: 'usefulLife', label: 'Useful Life (years)', type: 'number' as const, required: true },
    { name: 'salvageValue', label: 'Salvage Value', type: 'number' as const, required: true },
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
    setEditingDepreciation(null);
    setIsModalOpen(true);
  };

  const handleEdit = (depreciation: Depreciation) => {
    setEditingDepreciation(depreciation);
    setIsModalOpen(true);
  };

  const handleDelete = (depreciation: Depreciation) => {
    if (confirm(`Delete depreciation record for ${depreciation.asset}?`)) {
      setDepreciations(depreciations.filter((d) => d.id !== depreciation.id));
      toast.success('Depreciation deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingDepreciation) {
      setDepreciations(depreciations.map((d) => (d.id === editingDepreciation.id ? { ...d, ...data } : d)));
      toast.success('Depreciation updated successfully');
    } else {
      const newDepreciation: Depreciation = {
        id: Date.now().toString(),
        annualDepreciation: 0,
        accumulatedDepreciation: 0,
        bookValue: 0,
        asset: data.asset,
        method: data.method,
        usefulLife: data.usefulLife,
        salvageValue: data.salvageValue,
        status: data.status,
        ...data,
      };
      setDepreciations([...depreciations, newDepreciation]);
      toast.success('Depreciation created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Asset Depreciation"
        description="Manage asset depreciation schedules"
        columns={columns}
        data={depreciations}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search depreciation..."
        addButtonLabel="New Depreciation"
      />

      <FormModal
        title={editingDepreciation ? 'Edit Depreciation' : 'New Depreciation'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingDepreciation || {}}
      />
    </>
  );
}
