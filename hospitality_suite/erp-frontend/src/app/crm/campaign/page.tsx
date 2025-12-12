'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Campaign {
  id: string;
  name: string;
  type: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  leads: number;
  conversions: number;
  status: string;
}

export default function CampaignPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

  const [campaigns, setCampaigns] = useState<Campaign[]>([
    {
      id: '1',
      name: 'Q1 2025 Hotel Partnership Drive',
      type: 'Email Marketing',
      startDate: '2025-01-01',
      endDate: '2025-03-31',
      budget: 50000,
      spent: 32000,
      leads: 145,
      conversions: 23,
      status: 'Active',
    },
    {
      id: '2',
      name: 'Trade Show Vegas 2025',
      type: 'Event',
      startDate: '2025-02-15',
      endDate: '2025-02-18',
      budget: 75000,
      spent: 75000,
      leads: 320,
      conversions: 48,
      status: 'Completed',
    },
    {
      id: '3',
      name: 'LinkedIn Targeted Ads',
      type: 'Digital Advertising',
      startDate: '2025-01-15',
      endDate: '2025-04-15',
      budget: 30000,
      spent: 12000,
      leads: 89,
      conversions: 12,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Campaign Name' },
    { key: 'type', label: 'Type' },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    {
      key: 'budget',
      label: 'Budget',
      render: (row: Campaign) => `$${row.budget.toLocaleString()}`,
    },
    {
      key: 'spent',
      label: 'Spent',
      render: (row: Campaign) => {
        const percentage = (row.spent / row.budget) * 100;
        return (
          <span className={percentage > 90 ? 'text-red-600' : ''}>
            ${row.spent.toLocaleString()} ({percentage.toFixed(0)}%)
          </span>
        );
      },
    },
    { key: 'leads', label: 'Leads' },
    {
      key: 'conversions',
      label: 'Conversions',
      render: (row: Campaign) => {
        const rate = (row.conversions / row.leads) * 100;
        return `${row.conversions} (${rate.toFixed(1)}%)`;
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Campaign) => {
        const variant = row.status === 'Active' ? 'success' : row.status === 'Completed' ? 'info' : 'neutral';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'name', label: 'Campaign Name', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Campaign Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Email Marketing', label: 'Email Marketing' },
        { value: 'Event', label: 'Event' },
        { value: 'Digital Advertising', label: 'Digital Advertising' },
        { value: 'Content Marketing', label: 'Content Marketing' },
        { value: 'Referral Program', label: 'Referral Program' },
      ],
    },
    { name: 'startDate', label: 'Start Date', type: 'date' as const, required: true },
    { name: 'endDate', label: 'End Date', type: 'date' as const, required: true },
    { name: 'budget', label: 'Budget', type: 'number' as const, required: true },
    { name: 'spent', label: 'Amount Spent', type: 'number' as const },
    { name: 'leads', label: 'Leads Generated', type: 'number' as const },
    { name: 'conversions', label: 'Conversions', type: 'number' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Planning', label: 'Planning' },
        { value: 'Active', label: 'Active' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingCampaign(null);
    setIsModalOpen(true);
  };

  const handleEdit = (campaign: Campaign) => {
    setEditingCampaign(campaign);
    setIsModalOpen(true);
  };

  const handleDelete = (campaign: Campaign) => {
    if (confirm(`Delete campaign ${campaign.name}?`)) {
      setCampaigns(campaigns.filter((c) => c.id !== campaign.id));
      toast.success('Campaign deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingCampaign) {
      setCampaigns(campaigns.map((c) => (c.id === editingCampaign.id ? { ...c, ...data } : c)));
      toast.success('Campaign updated successfully');
    } else {
      const newCampaign: Campaign = {
        id: Date.now().toString(),
        spent: 0,
        leads: 0,
        conversions: 0,
        ...data,
      };
      setCampaigns([...campaigns, newCampaign]);
      toast.success('Campaign created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Marketing Campaigns"
        description="Plan and track marketing campaigns and ROI"
        columns={columns}
        data={campaigns}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search campaigns..."
        addButtonLabel="New Campaign"
      />

      <FormModal
        title={editingCampaign ? 'Edit Campaign' : 'New Campaign'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCampaign || {}}
      />
    </>
  );
}
