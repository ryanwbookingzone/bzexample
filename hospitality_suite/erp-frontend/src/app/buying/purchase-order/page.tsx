'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { OrderStatus } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplier: string;
  date: string;
  expectedDelivery: string;
  total: number;
  status: string;
  items: number;
}

export default function PurchaseOrderPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPO, setEditingPO] = useState<PurchaseOrder | null>(null);

  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    {
      id: '1',
      poNumber: 'PO-2025-001',
      supplier: 'Sysco Corporation',
      date: '2025-01-15',
      expectedDelivery: '2025-01-25',
      total: 45000,
      status: 'Confirmed',
      items: 25,
    },
    {
      id: '2',
      poNumber: 'PO-2025-002',
      supplier: 'US Foods',
      date: '2025-01-16',
      expectedDelivery: '2025-01-26',
      total: 32500,
      status: 'Pending',
      items: 18,
    },
    {
      id: '3',
      poNumber: 'PO-2025-003',
      supplier: 'Performance Food Group',
      date: '2025-01-17',
      expectedDelivery: '2025-01-27',
      total: 56000,
      status: 'Shipped',
      items: 30,
    },
  ]);

  const columns = [
    { key: 'poNumber', label: 'PO Number' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'date', label: 'Order Date' },
    { key: 'expectedDelivery', label: 'Expected Delivery' },
    {
      key: 'total',
      label: 'Total',
      render: (row: PurchaseOrder) => `$${row.total.toLocaleString()}`,
    },
    { key: 'items', label: 'Items' },
    {
      key: 'status',
      label: 'Status',
      render: (row: PurchaseOrder) => <OrderStatus status={row.status} />,
    },
  ];

  const formFields = [
    { name: 'poNumber', label: 'PO Number', type: 'text' as const, required: true },
    { name: 'supplier', label: 'Supplier', type: 'text' as const, required: true },
    { name: 'date', label: 'Order Date', type: 'date' as const, required: true },
    { name: 'expectedDelivery', label: 'Expected Delivery', type: 'date' as const, required: true },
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
        { value: 'Shipped', label: 'Shipped' },
        { value: 'Delivered', label: 'Delivered' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingPO(null);
    setIsModalOpen(true);
  };

  const handleEdit = (po: PurchaseOrder) => {
    setEditingPO(po);
    setIsModalOpen(true);
  };

  const handleDelete = (po: PurchaseOrder) => {
    if (confirm(`Delete purchase order ${po.poNumber}?`)) {
      setPurchaseOrders(purchaseOrders.filter((p) => p.id !== po.id));
      toast.success('Purchase order deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingPO) {
      setPurchaseOrders(purchaseOrders.map((p) => (p.id === editingPO.id ? { ...p, ...data } : p)));
      toast.success('Purchase order updated successfully');
    } else {
      const newPO: PurchaseOrder = {
        id: Date.now().toString(),
        ...data,
      };
      setPurchaseOrders([...purchaseOrders, newPO]);
      toast.success('Purchase order created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Purchase Orders"
        description="Manage supplier purchase orders and track deliveries"
        columns={columns}
        data={purchaseOrders}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search purchase orders..."
        addButtonLabel="New PO"
      />

      <FormModal
        title={editingPO ? 'Edit Purchase Order' : 'New Purchase Order'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingPO || {}}
      />
    </>
  );
}
