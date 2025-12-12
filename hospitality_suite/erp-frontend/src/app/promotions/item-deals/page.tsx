'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface ItemDeal {
  id: string;
  dealName: string;
  item: string;
  originalPrice: number;
  dealPrice: number;
  discount: number;
  validFrom: string;
  validTo: string;
  sold: number;
  status: string;
}

export default function ItemDealsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState<ItemDeal | null>(null);

  const [deals, setDeals] = useState<ItemDeal[]>([
    {
      id: '1',
      dealName: 'Premium Suite Weekend Special',
      item: 'Premium Suite Package',
      originalPrice: 599,
      dealPrice: 449,
      discount: 25,
      validFrom: '2025-01-20',
      validTo: '2025-03-31',
      sold: 45,
      status: 'Active',
    },
    {
      id: '2',
      dealName: 'Dining Bundle Offer',
      item: 'Dinner for Two',
      originalPrice: 150,
      dealPrice: 119,
      discount: 21,
      validFrom: '2025-02-01',
      validTo: '2025-02-28',
      sold: 89,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'dealName', label: 'Deal Name' },
    { key: 'item', label: 'Item' },
    {
      key: 'originalPrice',
      label: 'Original Price',
      render: (row: ItemDeal) => `$${row.originalPrice}`,
    },
    {
      key: 'dealPrice',
      label: 'Deal Price',
      render: (row: ItemDeal) => `$${row.dealPrice}`,
    },
    {
      key: 'discount',
      label: 'Discount',
      render: (row: ItemDeal) => `${row.discount}%`,
    },
    { key: 'validFrom', label: 'Valid From' },
    { key: 'validTo', label: 'Valid To' },
    { key: 'sold', label: 'Sold' },
    {
      key: 'status',
      label: 'Status',
      render: (row: ItemDeal) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'dealName', label: 'Deal Name', type: 'text' as const, required: true },
    { name: 'item', label: 'Item Name', type: 'text' as const, required: true },
    { name: 'originalPrice', label: 'Original Price', type: 'number' as const, required: true },
    { name: 'dealPrice', label: 'Deal Price', type: 'number' as const, required: true },
    { name: 'discount', label: 'Discount %', type: 'number' as const, required: true },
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

  const handleEdit = (deal: ItemDeal) => {
    setEditingDeal(deal);
    setIsModalOpen(true);
  };

  const handleDelete = (deal: ItemDeal) => {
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
      const newDeal: ItemDeal = {
        id: Date.now().toString(),
        sold: 0,
        ...data,
      };
      setDeals([...deals, newDeal]);
      toast.success('Deal created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Item Deals"
        description="Create and manage special pricing for specific items"
        columns={columns}
        data={deals}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search item deals..."
        addButtonLabel="New Item Deal"
      />

      <FormModal
        title={editingDeal ? 'Edit Item Deal' : 'New Item Deal'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingDeal || {}}
      />
    </>
  );
}
