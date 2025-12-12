'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface PromoCode {
  id: string;
  code: string;
  description: string;
  discountType: string;
  discountValue: number;
  validFrom: string;
  validTo: string;
  usageCount: number;
  usageLimit: number;
  status: string;
}

export default function PromoCodesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<PromoCode | null>(null);

  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([
    {
      id: '1',
      code: 'SUMMER25',
      description: 'Summer 2025 Special',
      discountType: 'Percentage',
      discountValue: 25,
      validFrom: '2025-06-01',
      validTo: '2025-08-31',
      usageCount: 145,
      usageLimit: 500,
      status: 'Active',
    },
    {
      id: '2',
      code: 'NEWGUEST50',
      description: 'New Guest Discount',
      discountType: 'Fixed',
      discountValue: 50,
      validFrom: '2025-01-01',
      validTo: '2025-12-31',
      usageCount: 89,
      usageLimit: 1000,
      status: 'Active',
    },
    {
      id: '3',
      code: 'WINTER20',
      description: 'Winter Promotion',
      discountType: 'Percentage',
      discountValue: 20,
      validFrom: '2024-12-01',
      validTo: '2025-02-28',
      usageCount: 320,
      usageLimit: 500,
      status: 'Expired',
    },
  ]);

  const columns = [
    { key: 'code', label: 'Promo Code' },
    { key: 'description', label: 'Description' },
    {
      key: 'discount',
      label: 'Discount',
      render: (row: PromoCode) =>
        row.discountType === 'Percentage' ? `${row.discountValue}%` : `$${row.discountValue}`,
    },
    { key: 'validFrom', label: 'Valid From' },
    { key: 'validTo', label: 'Valid To' },
    {
      key: 'usage',
      label: 'Usage',
      render: (row: PromoCode) => `${row.usageCount}/${row.usageLimit}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: PromoCode) => {
        const variant = row.status === 'Active' ? 'success' : row.status === 'Expired' ? 'neutral' : 'danger';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'code', label: 'Promo Code', type: 'text' as const, required: true, placeholder: 'e.g., SUMMER25' },
    { name: 'description', label: 'Description', type: 'text' as const, required: true },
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
    { name: 'validFrom', label: 'Valid From', type: 'date' as const, required: true },
    { name: 'validTo', label: 'Valid To', type: 'date' as const, required: true },
    { name: 'usageLimit', label: 'Usage Limit', type: 'number' as const, required: true },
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
    setEditingCode(null);
    setIsModalOpen(true);
  };

  const handleEdit = (code: PromoCode) => {
    setEditingCode(code);
    setIsModalOpen(true);
  };

  const handleDelete = (code: PromoCode) => {
    if (confirm(`Delete promo code ${code.code}?`)) {
      setPromoCodes(promoCodes.filter((c) => c.id !== code.id));
      toast.success('Promo code deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingCode) {
      setPromoCodes(promoCodes.map((c) => (c.id === editingCode.id ? { ...c, ...data } : c)));
      toast.success('Promo code updated successfully');
    } else {
      const newCode: PromoCode = {
        id: Date.now().toString(),
        usageCount: 0,
        ...data,
      };
      setPromoCodes([...promoCodes, newCode]);
      toast.success('Promo code created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Promo Codes"
        description="Create and manage promotional discount codes"
        columns={columns}
        data={promoCodes}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search promo codes..."
        addButtonLabel="New Promo Code"
      />

      <FormModal
        title={editingCode ? 'Edit Promo Code' : 'New Promo Code'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCode || {}}
      />
    </>
  );
}
