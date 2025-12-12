'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { OrderStatus } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface PurchaseReceipt {
  id: string;
  receiptNumber: string;
  poNumber: string;
  supplier: string;
  date: string;
  items: number;
  status: string;
}

export default function PurchaseReceiptPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReceipt, setEditingReceipt] = useState<PurchaseReceipt | null>(null);

  const [receipts, setReceipts] = useState<PurchaseReceipt[]>([
    {
      id: '1',
      receiptNumber: 'REC-2025-001',
      poNumber: 'PO-2025-001',
      supplier: 'Sysco Corporation',
      date: '2025-01-26',
      items: 25,
      status: 'Received',
    },
    {
      id: '2',
      receiptNumber: 'REC-2025-002',
      poNumber: 'PO-2025-002',
      supplier: 'US Foods',
      date: '2025-01-27',
      items: 18,
      status: 'Partial',
    },
    {
      id: '3',
      receiptNumber: 'REC-2025-003',
      poNumber: 'PO-2025-003',
      supplier: 'Performance Food Group',
      date: '2025-01-28',
      items: 30,
      status: 'Processing',
    },
  ]);

  const columns = [
    { key: 'receiptNumber', label: 'Receipt #' },
    { key: 'poNumber', label: 'PO Number' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'date', label: 'Receipt Date' },
    { key: 'items', label: 'Items' },
    {
      key: 'status',
      label: 'Status',
      render: (row: PurchaseReceipt) => <OrderStatus status={row.status} />,
    },
  ];

  const formFields = [
    { name: 'receiptNumber', label: 'Receipt Number', type: 'text' as const, required: true },
    { name: 'poNumber', label: 'PO Number', type: 'text' as const, required: true },
    { name: 'supplier', label: 'Supplier', type: 'text' as const, required: true },
    { name: 'date', label: 'Receipt Date', type: 'date' as const, required: true },
    { name: 'items', label: 'Number of Items', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Processing', label: 'Processing' },
        { value: 'Partial', label: 'Partial' },
        { value: 'Received', label: 'Received' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingReceipt(null);
    setIsModalOpen(true);
  };

  const handleEdit = (receipt: PurchaseReceipt) => {
    setEditingReceipt(receipt);
    setIsModalOpen(true);
  };

  const handleDelete = (receipt: PurchaseReceipt) => {
    if (confirm(`Delete receipt ${receipt.receiptNumber}?`)) {
      setReceipts(receipts.filter((r) => r.id !== receipt.id));
      toast.success('Receipt deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingReceipt) {
      setReceipts(receipts.map((r) => (r.id === editingReceipt.id ? { ...r, ...data } : r)));
      toast.success('Receipt updated successfully');
    } else {
      const newReceipt: PurchaseReceipt = {
        id: Date.now().toString(),
        ...data,
      };
      setReceipts([...receipts, newReceipt]);
      toast.success('Receipt created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Purchase Receipts"
        description="Track incoming deliveries and manage goods receipt"
        columns={columns}
        data={receipts}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search receipts..."
        addButtonLabel="New Receipt"
      />

      <FormModal
        title={editingReceipt ? 'Edit Receipt' : 'New Receipt'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingReceipt || {}}
      />
    </>
  );
}
