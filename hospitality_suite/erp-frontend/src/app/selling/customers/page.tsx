'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  totalOrders: number;
  totalSpent: number;
  status: string;
}

export default function CustomersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john@marriott.com',
      phone: '(555) 123-4567',
      company: 'Marriott International',
      totalOrders: 15,
      totalSpent: 1850000,
      status: 'Active',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@hilton.com',
      phone: '(555) 234-5678',
      company: 'Hilton Hotels',
      totalOrders: 12,
      totalSpent: 1250000,
      status: 'Active',
    },
    {
      id: '3',
      name: 'Michael Brown',
      email: 'michael@hyatt.com',
      phone: '(555) 345-6789',
      company: 'Hyatt Corporation',
      totalOrders: 8,
      totalSpent: 950000,
      status: 'Inactive',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'company', label: 'Company' },
    { key: 'totalOrders', label: 'Orders' },
    {
      key: 'totalSpent',
      label: 'Total Spent',
      render: (row: Customer) => `$${row.totalSpent.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Customer) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'name', label: 'Customer Name', type: 'text' as const, required: true },
    { name: 'email', label: 'Email', type: 'email' as const, required: true },
    { name: 'phone', label: 'Phone', type: 'text' as const, required: true },
    { name: 'company', label: 'Company', type: 'text' as const, required: true },
    { name: 'totalOrders', label: 'Total Orders', type: 'number' as const },
    { name: 'totalSpent', label: 'Total Spent', type: 'number' as const },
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
    setEditingCustomer(null);
    setIsModalOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const handleDelete = (customer: Customer) => {
    if (confirm(`Delete customer ${customer.name}?`)) {
      setCustomers(customers.filter((c) => c.id !== customer.id));
      toast.success('Customer deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingCustomer) {
      setCustomers(customers.map((c) => (c.id === editingCustomer.id ? { ...c, ...data } : c)));
      toast.success('Customer updated successfully');
    } else {
      const newCustomer: Customer = {
        id: Date.now().toString(),
        totalOrders: 0,
        totalSpent: 0,
        ...data,
      };
      setCustomers([...customers, newCustomer]);
      toast.success('Customer created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Customers"
        description="Manage customer information and track purchasing history"
        columns={columns}
        data={customers}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search customers..."
        addButtonLabel="New Customer"
      />

      <FormModal
        title={editingCustomer ? 'Edit Customer' : 'New Customer'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCustomer || {}}
      />
    </>
  );
}
