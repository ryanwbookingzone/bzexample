'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface CRMCustomer {
  id: string;
  name: string;
  type: string;
  industry: string;
  email: string;
  phone: string;
  totalRevenue: number;
  lastContact: string;
  status: string;
}

export default function CRMCustomerPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<CRMCustomer | null>(null);

  const [customers, setCustomers] = useState<CRMCustomer[]>([
    {
      id: '1',
      name: 'MGM Resorts International',
      type: 'Enterprise',
      industry: 'Hospitality',
      email: 'contact@mgmresorts.com',
      phone: '(702) 693-7120',
      totalRevenue: 2500000,
      lastContact: '2025-01-15',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Caesars Entertainment',
      type: 'Enterprise',
      industry: 'Gaming & Hospitality',
      email: 'info@caesars.com',
      phone: '(702) 407-6000',
      totalRevenue: 1800000,
      lastContact: '2025-01-12',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Wynn Resorts',
      type: 'Enterprise',
      industry: 'Luxury Hospitality',
      email: 'contact@wynnresorts.com',
      phone: '(702) 770-7000',
      totalRevenue: 3200000,
      lastContact: '2025-01-10',
      status: 'VIP',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Customer Name' },
    {
      key: 'type',
      label: 'Type',
      render: (row: CRMCustomer) => (
        <StatusBadge status={row.type} variant={row.type === 'Enterprise' ? 'purple' : 'info'} />
      ),
    },
    { key: 'industry', label: 'Industry' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    {
      key: 'totalRevenue',
      label: 'Total Revenue',
      render: (row: CRMCustomer) => `$${row.totalRevenue.toLocaleString()}`,
    },
    { key: 'lastContact', label: 'Last Contact' },
    {
      key: 'status',
      label: 'Status',
      render: (row: CRMCustomer) => {
        const variant = row.status === 'VIP' ? 'purple' : row.status === 'Active' ? 'success' : 'neutral';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'name', label: 'Customer Name', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Customer Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Enterprise', label: 'Enterprise' },
        { value: 'SMB', label: 'Small/Medium Business' },
        { value: 'Individual', label: 'Individual' },
      ],
    },
    { name: 'industry', label: 'Industry', type: 'text' as const, required: true },
    { name: 'email', label: 'Email', type: 'email' as const, required: true },
    { name: 'phone', label: 'Phone', type: 'text' as const, required: true },
    { name: 'totalRevenue', label: 'Total Revenue', type: 'number' as const },
    { name: 'lastContact', label: 'Last Contact Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'VIP', label: 'VIP' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingCustomer(null);
    setIsModalOpen(true);
  };

  const handleEdit = (customer: CRMCustomer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const handleDelete = (customer: CRMCustomer) => {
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
      const newCustomer: CRMCustomer = {
        id: Date.now().toString(),
        totalRevenue: 0,
        ...data,
      };
      setCustomers([...customers, newCustomer]);
      toast.success('Customer created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="CRM Customers"
        description="Manage customer accounts and relationships"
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
