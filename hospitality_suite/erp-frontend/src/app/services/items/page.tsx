'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface ServiceItem {
  id: string;
  itemName: string;
  service: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  status: string;
}

export default function ServiceItemsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ServiceItem | null>(null);

  const [items, setItems] = useState<ServiceItem[]>([
    {
      id: '1',
      itemName: 'Spa Robe & Slippers',
      service: 'Spa Treatment - Deluxe',
      sku: 'SPA-ROBE-001',
      quantity: 150,
      unitPrice: 45,
      status: 'Active',
    },
    {
      id: '2',
      itemName: 'Golf Club Set - Rental',
      service: 'Private Golf Lessons',
      sku: 'GOLF-CLUB-RENT',
      quantity: 25,
      unitPrice: 75,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'itemName', label: 'Item Name' },
    { key: 'service', label: 'Associated Service' },
    { key: 'sku', label: 'SKU' },
    { key: 'quantity', label: 'Quantity' },
    {
      key: 'unitPrice',
      label: 'Unit Price',
      render: (row: ServiceItem) => `$${row.unitPrice}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: ServiceItem) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'itemName', label: 'Item Name', type: 'text' as const, required: true },
    { name: 'service', label: 'Associated Service', type: 'text' as const, required: true },
    { name: 'sku', label: 'SKU', type: 'text' as const, required: true },
    { name: 'quantity', label: 'Quantity', type: 'number' as const, required: true },
    { name: 'unitPrice', label: 'Unit Price', type: 'number' as const, required: true },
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
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: ServiceItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item: ServiceItem) => {
    if (confirm(`Delete item ${item.itemName}?`)) {
      setItems(items.filter((i) => i.id !== item.id));
      toast.success('Item deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingItem) {
      setItems(items.map((i) => (i.id === editingItem.id ? { ...i, ...data } : i)));
      toast.success('Item updated successfully');
    } else {
      const newItem: ServiceItem = {
        id: Date.now().toString(),
        ...data,
      };
      setItems([...items, newItem]);
      toast.success('Item created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Service Items"
        description="Manage items and equipment for services"
        columns={columns}
        data={items}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search service items..."
        addButtonLabel="New Service Item"
      />

      <FormModal
        title={editingItem ? 'Edit Service Item' : 'New Service Item'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingItem || {}}
      />
    </>
  );
}
