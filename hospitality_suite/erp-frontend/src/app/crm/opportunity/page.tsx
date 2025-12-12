'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Opportunity {
  id: string;
  name: string;
  account: string;
  value: number;
  probability: number;
  stage: string;
  expectedClose: string;
  owner: string;
}

export default function OpportunityPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpportunity, setEditingOpportunity] = useState<Opportunity | null>(null);

  const [opportunities, setOpportunities] = useState<Opportunity[]>([
    {
      id: '1',
      name: 'MGM Grand Hotel Renovation',
      account: 'MGM Resorts',
      value: 850000,
      probability: 75,
      stage: 'Negotiation',
      expectedClose: '2025-02-28',
      owner: 'John Smith',
    },
    {
      id: '2',
      name: 'Caesars Palace F&B Upgrade',
      account: 'Caesars Entertainment',
      value: 450000,
      probability: 60,
      stage: 'Proposal',
      expectedClose: '2025-03-15',
      owner: 'Sarah Johnson',
    },
    {
      id: '3',
      name: 'Wynn Resort Expansion',
      account: 'Wynn Resorts',
      value: 1200000,
      probability: 90,
      stage: 'Closing',
      expectedClose: '2025-01-31',
      owner: 'Michael Brown',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Opportunity' },
    { key: 'account', label: 'Account' },
    {
      key: 'value',
      label: 'Value',
      render: (row: Opportunity) => `$${row.value.toLocaleString()}`,
    },
    {
      key: 'probability',
      label: 'Probability',
      render: (row: Opportunity) => `${row.probability}%`,
    },
    {
      key: 'stage',
      label: 'Stage',
      render: (row: Opportunity) => {
        const variant =
          row.stage === 'Closing'
            ? 'success'
            : row.stage === 'Negotiation'
            ? 'info'
            : row.stage === 'Proposal'
            ? 'purple'
            : 'warning';
        return <StatusBadge status={row.stage} variant={variant} />;
      },
    },
    { key: 'expectedClose', label: 'Expected Close' },
    { key: 'owner', label: 'Owner' },
  ];

  const formFields = [
    { name: 'name', label: 'Opportunity Name', type: 'text' as const, required: true },
    { name: 'account', label: 'Account', type: 'text' as const, required: true },
    { name: 'value', label: 'Opportunity Value', type: 'number' as const, required: true },
    { name: 'probability', label: 'Win Probability (%)', type: 'number' as const, required: true },
    {
      name: 'stage',
      label: 'Sales Stage',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Prospecting', label: 'Prospecting' },
        { value: 'Qualification', label: 'Qualification' },
        { value: 'Proposal', label: 'Proposal' },
        { value: 'Negotiation', label: 'Negotiation' },
        { value: 'Closing', label: 'Closing' },
        { value: 'Won', label: 'Won' },
        { value: 'Lost', label: 'Lost' },
      ],
    },
    { name: 'expectedClose', label: 'Expected Close Date', type: 'date' as const, required: true },
    { name: 'owner', label: 'Opportunity Owner', type: 'text' as const, required: true },
  ];

  const handleAdd = () => {
    setEditingOpportunity(null);
    setIsModalOpen(true);
  };

  const handleEdit = (opportunity: Opportunity) => {
    setEditingOpportunity(opportunity);
    setIsModalOpen(true);
  };

  const handleDelete = (opportunity: Opportunity) => {
    if (confirm(`Delete opportunity ${opportunity.name}?`)) {
      setOpportunities(opportunities.filter((o) => o.id !== opportunity.id));
      toast.success('Opportunity deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingOpportunity) {
      setOpportunities(opportunities.map((o) => (o.id === editingOpportunity.id ? { ...o, ...data } : o)));
      toast.success('Opportunity updated successfully');
    } else {
      const newOpportunity: Opportunity = {
        id: Date.now().toString(),
        ...data,
      };
      setOpportunities([...opportunities, newOpportunity]);
      toast.success('Opportunity created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Opportunities"
        description="Track sales opportunities and forecast revenue"
        columns={columns}
        data={opportunities}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search opportunities..."
        addButtonLabel="New Opportunity"
      />

      <FormModal
        title={editingOpportunity ? 'Edit Opportunity' : 'New Opportunity'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingOpportunity || {}}
      />
    </>
  );
}
