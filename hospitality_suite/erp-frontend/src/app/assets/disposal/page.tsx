'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Disposal {
  id: string;
  disposalNumber: string;
  asset: string;
  disposalDate: string;
  method: string;
  proceedsAmount: number;
  bookValue: number;
  gainLoss: number;
  status: string;
}

export default function DisposalPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDisposal, setEditingDisposal] = useState<Disposal | null>(null);

  const [disposals, setDisposals] = useState<Disposal[]>([
    {
      id: '1',
      disposalNumber: 'DSP-2025-001',
      asset: 'Old Forklift - Hyster H50',
      disposalDate: '2025-10-15',
      method: 'Sale',
      proceedsAmount: 8000,
      bookValue: 5000,
      gainLoss: 3000,
      status: 'Completed',
    },
    {
      id: '2',
      disposalNumber: 'DSP-2025-002',
      asset: 'Outdated Lathe Machine',
      disposalDate: '2025-11-01',
      method: 'Scrap',
      proceedsAmount: 500,
      bookValue: 2000,
      gainLoss: -1500,
      status: 'Completed',
    },
    {
      id: '3',
      disposalNumber: 'DSP-2025-003',
      asset: 'Obsolete Printer System',
      disposalDate: '2025-12-01',
      method: 'Donation',
      proceedsAmount: 0,
      bookValue: 1000,
      gainLoss: -1000,
      status: 'Pending',
    },
  ]);

  const columns = [
    { key: 'disposalNumber', label: 'Disposal #' },
    { key: 'asset', label: 'Asset' },
    { key: 'disposalDate', label: 'Disposal Date' },
    { key: 'method', label: 'Method' },
    {
      key: 'proceedsAmount',
      label: 'Proceeds',
      render: (row: Disposal) => `$${row.proceedsAmount.toLocaleString()}`,
    },
    {
      key: 'gainLoss',
      label: 'Gain/Loss',
      render: (row: Disposal) => (
        <span className={row.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}>
          {row.gainLoss >= 0 ? '+' : ''}${row.gainLoss.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Disposal) => (
        <StatusBadge
          status={row.status}
          variant={row.status === 'Completed' ? 'success' : 'warning'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'disposalNumber', label: 'Disposal Number', type: 'text' as const, required: true },
    { name: 'asset', label: 'Asset', type: 'text' as const, required: true },
    { name: 'disposalDate', label: 'Disposal Date', type: 'date' as const, required: true },
    {
      name: 'method',
      label: 'Disposal Method',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Sale', label: 'Sale' },
        { value: 'Scrap', label: 'Scrap' },
        { value: 'Donation', label: 'Donation' },
        { value: 'Trade-In', label: 'Trade-In' },
      ],
    },
    { name: 'proceedsAmount', label: 'Proceeds Amount', type: 'number' as const, required: true },
    { name: 'bookValue', label: 'Book Value', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingDisposal(null);
    setIsModalOpen(true);
  };

  const handleEdit = (disposal: Disposal) => {
    setEditingDisposal(disposal);
    setIsModalOpen(true);
  };

  const handleDelete = (disposal: Disposal) => {
    if (confirm(`Delete disposal ${disposal.disposalNumber}?`)) {
      setDisposals(disposals.filter((d) => d.id !== disposal.id));
      toast.success('Disposal deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    const processedData = {
      ...data,
      gainLoss: data.proceedsAmount - data.bookValue,
    } as Record<string, any>;

    if (editingDisposal) {
      setDisposals(disposals.map((d) => (d.id === editingDisposal.id ? { ...d, ...processedData } as Disposal : d)));
      toast.success('Disposal updated successfully');
    } else {
      const newDisposal: Disposal = {
        id: Date.now().toString(),
        disposalNumber: processedData.disposalNumber,
        asset: processedData.asset,
        disposalDate: processedData.disposalDate,
        method: processedData.method,
        proceedsAmount: processedData.proceedsAmount,
        bookValue: processedData.bookValue,
        gainLoss: processedData.gainLoss,
        status: processedData.status,
        ...processedData,
      };
      setDisposals([...disposals, newDisposal]);
      toast.success('Disposal created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Asset Disposals"
        description="Manage asset retirement and disposal"
        columns={columns}
        data={disposals}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search disposals..."
        addButtonLabel="New Disposal"
      />

      <FormModal
        title={editingDisposal ? 'Edit Disposal' : 'New Disposal'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingDisposal || {}}
      />
    </>
  );
}
