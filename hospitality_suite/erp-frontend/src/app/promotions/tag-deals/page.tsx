'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface TagDeal {
  id: string;
  dealName: string;
  tags: string;
  discountType: string;
  discountValue: number;
  validFrom: string;
  validTo: string;
  minPurchase: number;
  status: string;
}

export default function TagDealsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState<TagDeal | null>(null);

  const [deals, setDeals] = useState<TagDeal[]>([
    {
      id: '1',
      dealName: 'Luxury Suite Sale',
      tags: 'Luxury, Premium, Suite',
      discountType: 'Percentage',
      discountValue: 20,
      validFrom: '2025-02-01',
      validTo: '2025-04-30',
      minPurchase: 500,
      status: 'Active',
    },
    {
      id: '2',
      dealName: 'Food & Beverage Special',
      tags: 'Food, Beverage, Dining',
      discountType: 'Fixed',
      discountValue: 25,
      validFrom: '2025-01-15',
      validTo: '2025-03-15',
      minPurchase: 100,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'dealName', label: 'Deal Name' },
    { key: 'tags', label: 'Tags' },
    {
      key: 'discount',
      label: 'Discount',
      render: (row: TagDeal) =>
        row.discountType === 'Percentage' ? `${row.discountValue}%` : `$${row.discountValue}`,
    },
    {
      key: 'minPurchase',
      label: 'Min Purchase',
      render: (row: TagDeal) => `$${row.minPurchase}`,
    },
    { key: 'validFrom', label: 'Valid From' },
    { key: 'validTo', label: 'Valid To' },
    {
      key: 'status',
      label: 'Status',
      render: (row: TagDeal) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'dealName', label: 'Deal Name', type: 'text' as const, required: true },
    { name: 'tags', label: 'Tags (comma separated)', type: 'text' as const, required: true },
    {
      name: 'discountType',
      label: 'Discount Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Percentage', label: 'Percentage' },
        { value: 'Fixed', label: 'Fixed Amount' },
      ],
    },
    { name: 'discountValue', label: 'Discount Value', type: 'number' as const, required: true },
    { name: 'minPurchase', label: 'Minimum Purchase', type: 'number' as const, required: true },
    { name: 'validFrom', label: 'Valid From', type: 'date' as const, required: true },
    { name: 'validTo', label: 'Valid To', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
        { value: 'Expired', label: 'Expired' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingDeal(null);
    setIsModalOpen(true);
  };

  const handleEdit = (deal: TagDeal) => {
    setEditingDeal(deal);
    setIsModalOpen(true);
  };

  const handleDelete = (deal: TagDeal) => {
    if (confirm(`Delete deal ${deal.dealName}?`)) {
      setDeals(deals.filter((d) => d.id !== deal.id));
      toast.success('Deal deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingDeal) {
      setDeals(deals.map((d) => (d.id === editingDeal.id ? { ...d, ...data } : d)));
      toast.success('Deal updated successfully');
    } else {
      const newDeal: TagDeal = {
        id: Date.now().toString(),
        ...data,
      };
      setDeals([...deals, newDeal]);
      toast.success('Deal created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Tag Deals"
        description="Create promotions for items with specific tags"
        columns={columns}
        data={deals}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search tag deals..."
        addButtonLabel="New Tag Deal"
      />

      <FormModal
        title={editingDeal ? 'Edit Tag Deal' : 'New Tag Deal'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingDeal || {}}
      />
    </>
  );
}
