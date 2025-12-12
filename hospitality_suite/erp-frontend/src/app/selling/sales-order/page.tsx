'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { OrderStatus } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface SalesOrder {
  id: string;
  orderNumber: string;
  customer: string;
  date: string;
  total: number;
  status: string;
  items: number;
}

export default function SalesOrderPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<SalesOrder | null>(null);

  // Mock data
  const [orders, setOrders] = useState<SalesOrder[]>([
    {
      id: '1',
      orderNumber: 'SO-2025-001',
      customer: 'Marriott International',
      date: '2025-01-15',
      total: 125000,
      status: 'Confirmed',
      items: 15,
    },
    {
      id: '2',
      orderNumber: 'SO-2025-002',
      customer: 'Hilton Hotels',
      date: '2025-01-16',
      total: 89500,
      status: 'Pending',
      items: 12,
    },
    {
      id: '3',
      orderNumber: 'SO-2025-003',
      customer: 'Hyatt Corporation',
      date: '2025-01-17',
      total: 156000,
      status: 'Processing',
      items: 20,
    },
  ]);

  const columns = [
    { key: 'orderNumber', label: 'Order #' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Date' },
    {
      key: 'total',
      label: 'Total',
      render: (row: SalesOrder) => `$${row.total.toLocaleString()}`,
    },
    { key: 'items', label: 'Items' },
    {
      key: 'status',
      label: 'Status',
      render: (row: SalesOrder) => <OrderStatus status={row.status} />,
    },
  ];

  const formFields = [
    { name: 'orderNumber', label: 'Order Number', type: 'text' as const, required: true },
    { name: 'customer', label: 'Customer', type: 'text' as const, required: true },
    { name: 'date', label: 'Order Date', type: 'date' as const, required: true },
    { name: 'total', label: 'Total Amount', type: 'number' as const, required: true },
    { name: 'items', label: 'Number of Items', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'Confirmed', label: 'Confirmed' },
        { value: 'Processing', label: 'Processing' },
        { value: 'Shipped', label: 'Shipped' },
        { value: 'Delivered', label: 'Delivered' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingOrder(null);
    setIsModalOpen(true);
  };

  const handleEdit = (order: SalesOrder) => {
    setEditingOrder(order);
    setIsModalOpen(true);
  };

  const handleDelete = (order: SalesOrder) => {
    if (confirm(`Delete order ${order.orderNumber}?`)) {
      setOrders(orders.filter((o) => o.id !== order.id));
      toast.success('Order deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingOrder) {
      setOrders(orders.map((o) => (o.id === editingOrder.id ? { ...o, ...data } : o)));
      toast.success('Order updated successfully');
    } else {
      const newOrder: SalesOrder = {
        id: Date.now().toString(),
        ...data,
      };
      setOrders([...orders, newOrder]);
      toast.success('Order created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Sales Orders"
        description="Manage customer sales orders and track order status"
        columns={columns}
        data={orders}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search orders..."
        addButtonLabel="New Order"
      />

      <FormModal
        title={editingOrder ? 'Edit Sales Order' : 'New Sales Order'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingOrder || {}}
      />
    </>
  );
}
