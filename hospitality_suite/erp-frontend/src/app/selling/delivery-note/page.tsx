'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { OrderStatus } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface DeliveryNote {
  id: string;
  deliveryNumber: string;
  salesOrder: string;
  customer: string;
  date: string;
  items: number;
  status: string;
  trackingNumber?: string;
}

export default function DeliveryNotePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<DeliveryNote | null>(null);

  const [deliveryNotes, setDeliveryNotes] = useState<DeliveryNote[]>([
    {
      id: '1',
      deliveryNumber: 'DN-2025-001',
      salesOrder: 'SO-2025-001',
      customer: 'Marriott International',
      date: '2025-01-16',
      items: 15,
      status: 'Shipped',
      trackingNumber: 'TRK123456789',
    },
    {
      id: '2',
      deliveryNumber: 'DN-2025-002',
      salesOrder: 'SO-2025-002',
      customer: 'Hilton Hotels',
      date: '2025-01-17',
      items: 12,
      status: 'Processing',
    },
    {
      id: '3',
      deliveryNumber: 'DN-2025-003',
      salesOrder: 'SO-2025-003',
      customer: 'Hyatt Corporation',
      date: '2025-01-18',
      items: 20,
      status: 'Delivered',
      trackingNumber: 'TRK987654321',
    },
  ]);

  const columns = [
    { key: 'deliveryNumber', label: 'Delivery #' },
    { key: 'salesOrder', label: 'Sales Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Delivery Date' },
    { key: 'items', label: 'Items' },
    { key: 'trackingNumber', label: 'Tracking #' },
    {
      key: 'status',
      label: 'Status',
      render: (row: DeliveryNote) => <OrderStatus status={row.status} />,
    },
  ];

  const formFields = [
    { name: 'deliveryNumber', label: 'Delivery Number', type: 'text' as const, required: true },
    { name: 'salesOrder', label: 'Sales Order', type: 'text' as const, required: true },
    { name: 'customer', label: 'Customer', type: 'text' as const, required: true },
    { name: 'date', label: 'Delivery Date', type: 'date' as const, required: true },
    { name: 'items', label: 'Number of Items', type: 'number' as const, required: true },
    { name: 'trackingNumber', label: 'Tracking Number', type: 'text' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Processing', label: 'Processing' },
        { value: 'Shipped', label: 'Shipped' },
        { value: 'Delivered', label: 'Delivered' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEdit = (note: DeliveryNote) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleDelete = (note: DeliveryNote) => {
    if (confirm(`Delete delivery note ${note.deliveryNumber}?`)) {
      setDeliveryNotes(deliveryNotes.filter((n) => n.id !== note.id));
      toast.success('Delivery note deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingNote) {
      setDeliveryNotes(deliveryNotes.map((n) => (n.id === editingNote.id ? { ...n, ...data } : n)));
      toast.success('Delivery note updated successfully');
    } else {
      const newNote: DeliveryNote = {
        id: Date.now().toString(),
        ...data,
      };
      setDeliveryNotes([...deliveryNotes, newNote]);
      toast.success('Delivery note created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Delivery Notes"
        description="Manage delivery notes and track shipment status"
        columns={columns}
        data={deliveryNotes}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search delivery notes..."
        addButtonLabel="New Delivery Note"
      />

      <FormModal
        title={editingNote ? 'Edit Delivery Note' : 'New Delivery Note'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingNote || {}}
      />
    </>
  );
}
