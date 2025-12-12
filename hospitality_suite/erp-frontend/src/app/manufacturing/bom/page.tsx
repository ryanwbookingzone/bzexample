'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface BOM {
  id: string;
  itemCode: string;
  itemName: string;
  quantity: number;
  uom: string;
  cost: number;
  leadTime: number;
  status: string;
}

export default function BOMPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBOM, setEditingBOM] = useState<BOM | null>(null);

  const [boms, setBoms] = useState<BOM[]>([
    {
      id: '1',
      itemCode: 'RAW-001',
      itemName: 'Steel Beam 10ft',
      quantity: 50,
      uom: 'EA',
      cost: 125.5,
      leadTime: 7,
      status: 'Active',
    },
    {
      id: '2',
      itemCode: 'RAW-002',
      itemName: 'Concrete Mix - Premium',
      quantity: 100,
      uom: 'BAG',
      cost: 18.75,
      leadTime: 3,
      status: 'Active',
    },
    {
      id: '3',
      itemCode: 'RAW-003',
      itemName: 'Electrical Conduit 2"',
      quantity: 200,
      uom: 'FT',
      cost: 3.25,
      leadTime: 5,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'itemCode', label: 'Item Code' },
    { key: 'itemName', label: 'Item Name' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'uom', label: 'UOM' },
    {
      key: 'cost',
      label: 'Unit Cost',
      render: (row: BOM) => `$${row.cost.toFixed(2)}`,
    },
    {
      key: 'leadTime',
      label: 'Lead Time',
      render: (row: BOM) => `${row.leadTime} days`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: BOM) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'itemCode', label: 'Item Code', type: 'text' as const, required: true },
    { name: 'itemName', label: 'Item Name', type: 'text' as const, required: true },
    { name: 'quantity', label: 'Quantity', type: 'number' as const, required: true },
    {
      name: 'uom',
      label: 'Unit of Measure',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'EA', label: 'Each' },
        { value: 'BAG', label: 'Bag' },
        { value: 'FT', label: 'Feet' },
        { value: 'LB', label: 'Pound' },
        { value: 'GAL', label: 'Gallon' },
      ],
    },
    { name: 'cost', label: 'Unit Cost', type: 'number' as const, required: true },
    { name: 'leadTime', label: 'Lead Time (days)', type: 'number' as const, required: true },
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
    setEditingBOM(null);
    setIsModalOpen(true);
  };

  const handleEdit = (bom: BOM) => {
    setEditingBOM(bom);
    setIsModalOpen(true);
  };

  const handleDelete = (bom: BOM) => {
    if (confirm(`Delete BOM item ${bom.itemName}?`)) {
      setBoms(boms.filter((b) => b.id !== bom.id));
      toast.success('BOM item deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingBOM) {
      setBoms(boms.map((b) => (b.id === editingBOM.id ? { ...b, ...data } : b)));
      toast.success('BOM item updated successfully');
    } else {
      const newBOM: BOM = {
        id: Date.now().toString(),
        ...data,
      };
      setBoms([...boms, newBOM]);
      toast.success('BOM item created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Bill of Materials (BOM)"
        description="Manage manufacturing bill of materials"
        columns={columns}
        data={boms}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search BOM items..."
        addButtonLabel="New BOM Item"
      />

      <FormModal
        title={editingBOM ? 'Edit BOM Item' : 'New BOM Item'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingBOM || {}}
      />
    </>
  );
}

