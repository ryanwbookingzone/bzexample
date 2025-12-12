'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Membership {
  id: string;
  tierName: string;
  description: string;
  annualFee: number;
  benefits: string;
  discountPercent: number;
  members: number;
  status: string;
}

export default function MembershipsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMembership, setEditingMembership] = useState<Membership | null>(null);

  const [memberships, setMemberships] = useState<Membership[]>([
    {
      id: '1',
      tierName: 'Platinum Elite',
      description: 'Top tier membership with exclusive benefits',
      annualFee: 2500,
      benefits: 'Free upgrades, 30% discount, Priority booking, Concierge service',
      discountPercent: 30,
      members: 156,
      status: 'Active',
    },
    {
      id: '2',
      tierName: 'Gold Member',
      description: 'Premium membership tier',
      annualFee: 1500,
      benefits: 'Room upgrades, 20% discount, Early booking access',
      discountPercent: 20,
      members: 445,
      status: 'Active',
    },
    {
      id: '3',
      tierName: 'Silver Member',
      description: 'Standard membership',
      annualFee: 750,
      benefits: '10% discount, Member-only events',
      discountPercent: 10,
      members: 892,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'tierName', label: 'Membership Tier' },
    { key: 'description', label: 'Description' },
    {
      key: 'annualFee',
      label: 'Annual Fee',
      render: (row: Membership) => `$${row.annualFee.toLocaleString()}`,
    },
    {
      key: 'discountPercent',
      label: 'Discount',
      render: (row: Membership) => `${row.discountPercent}%`,
    },
    { key: 'members', label: 'Members' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Membership) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'tierName', label: 'Membership Tier Name', type: 'text' as const, required: true },
    { name: 'description', label: 'Description', type: 'text' as const, required: true },
    { name: 'annualFee', label: 'Annual Fee', type: 'number' as const, required: true },
    { name: 'benefits', label: 'Benefits (comma separated)', type: 'textarea' as const, required: true },
    { name: 'discountPercent', label: 'Discount Percentage', type: 'number' as const, required: true },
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
    setEditingMembership(null);
    setIsModalOpen(true);
  };

  const handleEdit = (membership: Membership) => {
    setEditingMembership(membership);
    setIsModalOpen(true);
  };

  const handleDelete = (membership: Membership) => {
    if (confirm(`Delete membership ${membership.tierName}?`)) {
      setMemberships(memberships.filter((m) => m.id !== membership.id));
      toast.success('Membership deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingMembership) {
      setMemberships(memberships.map((m) => (m.id === editingMembership.id ? { ...m, ...data } : m)));
      toast.success('Membership updated successfully');
    } else {
      const newMembership: Membership = {
        id: Date.now().toString(),
        members: 0,
        ...data,
      };
      setMemberships([...memberships, newMembership]);
      toast.success('Membership created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Membership Tiers"
        description="Manage membership programs and loyalty tiers"
        columns={columns}
        data={memberships}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search memberships..."
        addButtonLabel="New Membership Tier"
      />

      <FormModal
        title={editingMembership ? 'Edit Membership' : 'New Membership'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingMembership || {}}
      />
    </>
  );
}
