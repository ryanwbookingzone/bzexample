'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  totalPurchases: number;
  status: string;
}

export default function SupplierPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Sysco Corporation',
      email: 'contact@sysco.com',
      phone: '(800) 555-1234',
      category: 'Food & Beverage',
      totalPurchases: 850000,
      status: 'Active',
    },
    {
      id: '2',
      name: 'US Foods',
      email: 'sales@usfoods.com',
      phone: '(800) 555-2345',
      category: 'Food & Beverage',
      totalPurchases: 720000,
      status: 'Active',
    },
    {
      id: '3',
      name: 'HD Supply',
      email: 'info@hdsupply.com',
      phone: '(800) 555-3456',
      category: 'Equipment & Supplies',
      totalPurchases: 450000,
      status: 'Inactive',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Supplier Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'category', label: 'Category' },
    {
      key: 'totalPurchases',
      label: 'Total Purchases',
      render: (row: Supplier) => `$${row.totalPurchases.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Supplier) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'name', label: 'Supplier Name', type: 'text' as const, required: true },
    { name: 'email', label: 'Email', type: 'email' as const, required: true },
    { name: 'phone', label: 'Phone', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Food & Beverage', label: 'Food & Beverage' },
        { value: 'Equipment & Supplies', label: 'Equipment & Supplies' },
        { value: 'Furniture', label: 'Furniture' },
        { value: 'Cleaning & Maintenance', label: 'Cleaning & Maintenance' },
        { value: 'Technology', label: 'Technology' },
      ],
    },
    { name: 'totalPurchases', label: 'Total Purchases', type: 'number' as const },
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
    setEditingSupplier(null);
    setIsModalOpen(true);
  };

  const handleEdit = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setIsModalOpen(true);
  };

  const handleDelete = (supplier: Supplier) => {
    if (confirm(`Delete supplier ${supplier.name}?`)) {
      setSuppliers(suppliers.filter((s) => s.id !== supplier.id));
      toast.success('Supplier deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingSupplier) {
      setSuppliers(suppliers.map((s) => (s.id === editingSupplier.id ? { ...s, ...data } : s)));
      toast.success('Supplier updated successfully');
    } else {
      const newSupplier: Supplier = {
        id: Date.now().toString(),
        totalPurchases: 0,
        ...data,
      };
      setSuppliers([...suppliers, newSupplier]);
      toast.success('Supplier created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Suppliers"
        description="Manage supplier information and track purchasing history"
        columns={columns}
        data={suppliers}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search suppliers..."
        addButtonLabel="New Supplier"
      />

      <FormModal
        title={editingSupplier ? 'Edit Supplier' : 'New Supplier'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingSupplier || {}}
      />
    </>
  );
}
