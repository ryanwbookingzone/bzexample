'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StockStatus } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Item {
  id: string;
  itemCode: string;
  itemName: string;
  category: string;
  uom: string;
  stockQty: number;
  reorderLevel: number;
  unitPrice: number;
  status: string;
}

export default function ItemPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const [items, setItems] = useState<Item[]>([
    {
      id: '1',
      itemCode: 'ITM-001',
      itemName: 'Premium Linens Set',
      category: 'Bedding',
      uom: 'Set',
      stockQty: 150,
      reorderLevel: 50,
      unitPrice: 89.99,
      status: 'In Stock',
    },
    {
      id: '2',
      itemCode: 'ITM-002',
      itemName: 'Bath Towel Premium',
      category: 'Bathroom',
      uom: 'Piece',
      stockQty: 25,
      reorderLevel: 50,
      unitPrice: 24.99,
      status: 'Low Stock',
    },
    {
      id: '3',
      itemCode: 'ITM-003',
      itemName: 'Cleaning Supplies Kit',
      category: 'Housekeeping',
      uom: 'Kit',
      stockQty: 0,
      reorderLevel: 20,
      unitPrice: 45.00,
      status: 'Out of Stock',
    },
  ]);

  const columns = [
    { key: 'itemCode', label: 'Item Code' },
    { key: 'itemName', label: 'Item Name' },
    { key: 'category', label: 'Category' },
    { key: 'stockQty', label: 'Stock Qty' },
    { key: 'reorderLevel', label: 'Reorder Level' },
    { key: 'uom', label: 'UOM' },
    {
      key: 'unitPrice',
      label: 'Unit Price',
      render: (row: Item) => `$${row.unitPrice.toFixed(2)}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Item) => <StockStatus status={row.status} />,
    },
  ];

  const formFields = [
    { name: 'itemCode', label: 'Item Code', type: 'text' as const, required: true },
    { name: 'itemName', label: 'Item Name', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Bedding', label: 'Bedding' },
        { value: 'Bathroom', label: 'Bathroom' },
        { value: 'Housekeeping', label: 'Housekeeping' },
        { value: 'Food & Beverage', label: 'Food & Beverage' },
        { value: 'Furniture', label: 'Furniture' },
      ],
    },
    { name: 'uom', label: 'Unit of Measure', type: 'text' as const, required: true },
    { name: 'stockQty', label: 'Stock Quantity', type: 'number' as const, required: true },
    { name: 'reorderLevel', label: 'Reorder Level', type: 'number' as const, required: true },
    { name: 'unitPrice', label: 'Unit Price', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'In Stock', label: 'In Stock' },
        { value: 'Low Stock', label: 'Low Stock' },
        { value: 'Out of Stock', label: 'Out of Stock' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item: Item) => {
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
      const newItem: Item = {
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
        title="Items"
        description="Manage inventory items and track stock levels"
        columns={columns}
        data={items}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search items..."
        addButtonLabel="New Item"
      />

      <FormModal
        title={editingItem ? 'Edit Item' : 'New Item'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingItem || {}}
      />
    </>
  );
}
