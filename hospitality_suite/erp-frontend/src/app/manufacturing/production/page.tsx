'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface ProductionOrder {
  id: string;
  orderNumber: string;
  product: string;
  quantity: number;
  produced: number;
  startDate: string;
  dueDate: string;
  status: string;
}

export default function ProductionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<ProductionOrder | null>(null);

  const [orders, setOrders] = useState<ProductionOrder[]>([
    {
      id: '1',
      orderNumber: 'PRO-2025-001',
      product: 'Custom Furniture Set',
      quantity: 25,
      produced: 18,
      startDate: '2025-11-01',
      dueDate: '2025-11-30',
      status: 'In Production',
    },
    {
      id: '2',
      orderNumber: 'PRO-2025-002',
      product: 'Conference Table - Large',
      quantity: 10,
      produced: 10,
      startDate: '2025-10-15',
      dueDate: '2025-11-15',
      status: 'Completed',
    },
    {
      id: '3',
      orderNumber: 'PRO-2025-003',
      product: 'Lobby Seating Units',
      quantity: 40,
      produced: 0,
      startDate: '2025-12-01',
      dueDate: '2025-12-31',
      status: 'Scheduled',
    },
  ]);

  const columns = [
    { key: 'orderNumber', label: 'Order #' },
    { key: 'product', label: 'Product' },
    {
      key: 'quantity',
      label: 'Quantity',
      render: (row: ProductionOrder) => `${row.produced} / ${row.quantity}`,
    },
    { key: 'startDate', label: 'Start Date' },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row: ProductionOrder) => (
        <StatusBadge
          status={row.status}
          variant={
            row.status === 'Completed'
              ? 'success'
              : row.status === 'In Production'
              ? 'warning'
              : 'neutral'
          }
        />
      ),
    },
  ];

  const formFields = [
    { name: 'orderNumber', label: 'Order Number', type: 'text' as const, required: true },
    { name: 'product', label: 'Product', type: 'text' as const, required: true },
    { name: 'quantity', label: 'Quantity', type: 'number' as const, required: true },
    { name: 'startDate', label: 'Start Date', type: 'date' as const, required: true },
    { name: 'dueDate', label: 'Due Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Scheduled', label: 'Scheduled' },
        { value: 'In Production', label: 'In Production' },
        { value: 'On Hold', label: 'On Hold' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingOrder(null);
    setIsModalOpen(true);
  };

  const handleEdit = (order: ProductionOrder) => {
    setEditingOrder(order);
    setIsModalOpen(true);
  };

  const handleDelete = (order: ProductionOrder) => {
    if (confirm(`Delete production order ${order.orderNumber}?`)) {
      setOrders(orders.filter((o) => o.id !== order.id));
      toast.success('Production order deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingOrder) {
      setOrders(orders.map((o) => (o.id === editingOrder.id ? { ...o, ...data } : o)));
      toast.success('Production order updated successfully');
    } else {
      const newOrder: ProductionOrder = {
        id: Date.now().toString(),
        produced: 0,
        ...data,
      };
      setOrders([...orders, newOrder]);
      toast.success('Production order created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Production Orders"
        description="Manage manufacturing production orders"
        columns={columns}
        data={orders}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search production orders..."
        addButtonLabel="New Production Order"
      />

      <FormModal
        title={editingOrder ? 'Edit Production Order' : 'New Production Order'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingOrder || {}}
      />
    </>
  );
}

