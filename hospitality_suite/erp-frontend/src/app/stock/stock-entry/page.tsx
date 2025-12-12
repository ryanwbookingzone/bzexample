'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface StockEntry {
  id: string;
  entryNumber: string;
  type: string;
  item: string;
  quantity: number;
  warehouse: string;
  date: string;
  reference: string;
  status: string;
}

export default function StockEntryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<StockEntry | null>(null);

  const [entries, setEntries] = useState<StockEntry[]>([
    {
      id: '1',
      entryNumber: 'STE-2025-001',
      type: 'Receipt',
      item: 'Premium Linens Set',
      quantity: 50,
      warehouse: 'Main Warehouse',
      date: '2025-01-15',
      reference: 'PO-2025-001',
      status: 'Completed',
    },
    {
      id: '2',
      entryNumber: 'STE-2025-002',
      type: 'Issue',
      item: 'Bath Towel Premium',
      quantity: 30,
      warehouse: 'Main Warehouse',
      date: '2025-01-16',
      reference: 'Job-2025-045',
      status: 'Completed',
    },
    {
      id: '3',
      entryNumber: 'STE-2025-003',
      type: 'Transfer',
      item: 'Cleaning Supplies Kit',
      quantity: 10,
      warehouse: 'Main Warehouse',
      date: '2025-01-17',
      reference: 'Transfer-001',
      status: 'Pending',
    },
  ]);

  const columns = [
    { key: 'entryNumber', label: 'Entry #' },
    {
      key: 'type',
      label: 'Type',
      render: (row: StockEntry) => (
        <StatusBadge
          status={row.type}
          variant={row.type === 'Receipt' ? 'success' : row.type === 'Issue' ? 'warning' : 'info'}
        />
      ),
    },
    { key: 'item', label: 'Item' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'warehouse', label: 'Warehouse' },
    { key: 'date', label: 'Date' },
    { key: 'reference', label: 'Reference' },
    {
      key: 'status',
      label: 'Status',
      render: (row: StockEntry) => (
        <StatusBadge status={row.status} variant={row.status === 'Completed' ? 'success' : 'warning'} />
      ),
    },
  ];

  const formFields = [
    { name: 'entryNumber', label: 'Entry Number', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Entry Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Receipt', label: 'Receipt' },
        { value: 'Issue', label: 'Issue' },
        { value: 'Transfer', label: 'Transfer' },
        { value: 'Adjustment', label: 'Adjustment' },
      ],
    },
    { name: 'item', label: 'Item', type: 'text' as const, required: true },
    { name: 'quantity', label: 'Quantity', type: 'number' as const, required: true },
    { name: 'warehouse', label: 'Warehouse', type: 'text' as const, required: true },
    { name: 'date', label: 'Date', type: 'date' as const, required: true },
    { name: 'reference', label: 'Reference', type: 'text' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingEntry(null);
    setIsModalOpen(true);
  };

  const handleEdit = (entry: StockEntry) => {
    setEditingEntry(entry);
    setIsModalOpen(true);
  };

  const handleDelete = (entry: StockEntry) => {
    if (confirm(`Delete stock entry ${entry.entryNumber}?`)) {
      setEntries(entries.filter((e) => e.id !== entry.id));
      toast.success('Stock entry deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingEntry) {
      setEntries(entries.map((e) => (e.id === editingEntry.id ? { ...e, ...data } : e)));
      toast.success('Stock entry updated successfully');
    } else {
      const newEntry: StockEntry = {
        id: Date.now().toString(),
        ...data,
      };
      setEntries([...entries, newEntry]);
      toast.success('Stock entry created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Stock Entries"
        description="Record stock movements and adjustments"
        columns={columns}
        data={entries}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search stock entries..."
        addButtonLabel="New Entry"
      />

      <FormModal
        title={editingEntry ? 'Edit Stock Entry' : 'New Stock Entry'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingEntry || {}}
      />
    </>
  );
}
