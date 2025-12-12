'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  apiKey: string;
  status: string;
}

export default function IntegrationsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIntegration, setEditingIntegration] = useState<Integration | null>(null);

  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: '1',
      name: 'Stripe Payment Gateway',
      category: 'Payments',
      description: 'Process credit card payments',
      apiKey: 'sk_test_**********************',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Twilio SMS',
      category: 'Communications',
      description: 'Send SMS notifications',
      apiKey: 'AC****************************',
      status: 'Active',
    },
    {
      id: '3',
      name: 'SendGrid Email',
      category: 'Communications',
      description: 'Email delivery service',
      apiKey: 'SG.****************************',
      status: 'Active',
    },
    {
      id: '4',
      name: 'QuickBooks Online',
      category: 'Accounting',
      description: 'Accounting system integration',
      apiKey: 'QB****************************',
      status: 'Inactive',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Integration Name' },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { key: 'apiKey', label: 'API Key' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Integration) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'name', label: 'Integration Name', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Payments', label: 'Payments' },
        { value: 'Communications', label: 'Communications' },
        { value: 'Accounting', label: 'Accounting' },
        { value: 'CRM', label: 'CRM' },
        { value: 'Analytics', label: 'Analytics' },
      ],
    },
    { name: 'description', label: 'Description', type: 'textarea' as const, required: true },
    { name: 'apiKey', label: 'API Key', type: 'text' as const, required: true },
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
    setEditingIntegration(null);
    setIsModalOpen(true);
  };

  const handleEdit = (integration: Integration) => {
    setEditingIntegration(integration);
    setIsModalOpen(true);
  };

  const handleDelete = (integration: Integration) => {
    if (confirm(`Delete integration ${integration.name}?`)) {
      setIntegrations(integrations.filter((i) => i.id !== integration.id));
      toast.success('Integration deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingIntegration) {
      setIntegrations(integrations.map((i) => (i.id === editingIntegration.id ? { ...i, ...data } : i)));
      toast.success('Integration updated successfully');
    } else {
      const newIntegration: Integration = {
        id: Date.now().toString(),
        ...data,
      };
      setIntegrations([...integrations, newIntegration]);
      toast.success('Integration created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Integrations"
        description="Manage third-party service integrations"
        columns={columns}
        data={integrations}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search integrations..."
        addButtonLabel="New Integration"
      />

      <FormModal
        title={editingIntegration ? 'Edit Integration' : 'New Integration'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingIntegration || {}}
      />
    </>
  );
}

