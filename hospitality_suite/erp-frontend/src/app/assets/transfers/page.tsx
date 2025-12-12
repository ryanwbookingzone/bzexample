'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Transfer {
  id: string;
  transferNumber: string;
  asset: string;
  fromLocation: string;
  toLocation: string;
  transferDate: string;
  transferredBy: string;
  reason: string;
  status: string;
}

export default function TransfersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransfer, setEditingTransfer] = useState<Transfer | null>(null);

  const [transfers, setTransfers] = useState<Transfer[]>([
    {
      id: '1',
      transferNumber: 'TRF-2025-001',
      asset: 'Forklift - Toyota 8FG',
      fromLocation: 'Warehouse A',
      toLocation: 'Warehouse B',
      transferDate: '2025-11-15',
      transferredBy: 'Logistics Team',
      reason: 'Capacity Rebalancing',
      status: 'Completed',
    },
    {
      id: '2',
      transferNumber: 'TRF-2025-002',
      asset: 'CNC Machine - Model X500',
      fromLocation: 'Factory Floor A',
      toLocation: 'Factory Floor B',
      transferDate: '2025-11-20',
      transferredBy: 'Operations Team',
      reason: 'Production Line Optimization',
      status: 'In Progress',
    },
    {
      id: '3',
      transferNumber: 'TRF-2025-003',
      asset: 'Paint Spray System',
      fromLocation: 'Paint Shop',
      toLocation: 'Maintenance Workshop',
      transferDate: '2025-11-19',
      transferredBy: 'Maintenance Team',
      reason: 'Scheduled Maintenance',
      status: 'Pending',
    },
  ]);

  const columns = [
    { key: 'transferNumber', label: 'Transfer #' },
    { key: 'asset', label: 'Asset' },
    {
      key: 'fromLocation',
      label: 'From → To',
      render: (row: Transfer) => `${row.fromLocation} → ${row.toLocation}`,
    },
    { key: 'transferDate', label: 'Transfer Date' },
    { key: 'transferredBy', label: 'Transferred By' },
    { key: 'reason', label: 'Reason' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Transfer) => (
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
    { name: 'transferNumber', label: 'Transfer Number', type: 'text' as const, required: true },
    { name: 'asset', label: 'Asset', type: 'text' as const, required: true },
    { name: 'fromLocation', label: 'From Location', type: 'text' as const, required: true },
    { name: 'toLocation', label: 'To Location', type: 'text' as const, required: true },
    { name: 'transferDate', label: 'Transfer Date', type: 'date' as const, required: true },
    { name: 'transferredBy', label: 'Transferred By', type: 'text' as const, required: true },
    { name: 'reason', label: 'Reason', type: 'textarea' as const, required: true },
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
    setEditingTransfer(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transfer: Transfer) => {
    setEditingTransfer(transfer);
    setIsModalOpen(true);
  };

  const handleDelete = (transfer: Transfer) => {
    if (confirm(`Delete transfer ${transfer.transferNumber}?`)) {
      setTransfers(transfers.filter((t) => t.id !== transfer.id));
      toast.success('Transfer deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingTransfer) {
      setTransfers(transfers.map((t) => (t.id === editingTransfer.id ? { ...t, ...data } : t)));
      toast.success('Transfer updated successfully');
    } else {
      const newTransfer: Transfer = {
        id: Date.now().toString(),
        ...data,
      };
      setTransfers([...transfers, newTransfer]);
      toast.success('Transfer created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Asset Transfers"
        description="Track asset movements between locations"
        columns={columns}
        data={transfers}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search transfers..."
        addButtonLabel="New Transfer"
      />

      <FormModal
        title={editingTransfer ? 'Edit Transfer' : 'New Transfer'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTransfer || {}}
      />
    </>
  );
}

