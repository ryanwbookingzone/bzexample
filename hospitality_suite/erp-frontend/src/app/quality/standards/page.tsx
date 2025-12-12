'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Standard {
  id: string;
  standardCode: string;
  standardName: string;
  category: string;
  version: string;
  effectiveDate: string;
  reviewDate: string;
  status: string;
}

export default function StandardsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStandard, setEditingStandard] = useState<Standard | null>(null);

  const [standards, setStandards] = useState<Standard[]>([
    {
      id: '1',
      standardCode: 'ISO-9001',
      standardName: 'Quality Management Systems',
      category: 'Quality',
      version: '2015',
      effectiveDate: '2020-01-01',
      reviewDate: '2025-12-31',
      status: 'Active',
    },
    {
      id: '2',
      standardCode: 'ISO-14001',
      standardName: 'Environmental Management',
      category: 'Environmental',
      version: '2015',
      effectiveDate: '2020-01-01',
      reviewDate: '2025-12-31',
      status: 'Active',
    },
    {
      id: '3',
      standardCode: 'ANSI-Z90.1',
      standardName: 'Safety Requirements for Furniture',
      category: 'Safety',
      version: '2019',
      effectiveDate: '2019-06-01',
      reviewDate: '2024-06-01',
      status: 'Under Review',
    },
  ]);

  const columns = [
    { key: 'standardCode', label: 'Standard Code' },
    { key: 'standardName', label: 'Standard Name' },
    { key: 'category', label: 'Category' },
    { key: 'version', label: 'Version' },
    { key: 'effectiveDate', label: 'Effective Date' },
    { key: 'reviewDate', label: 'Review Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Standard) => (
        <StatusBadge
          status={row.status}
          variant={row.status === 'Active' ? 'success' : 'warning'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'standardCode', label: 'Standard Code', type: 'text' as const, required: true },
    { name: 'standardName', label: 'Standard Name', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Quality', label: 'Quality' },
        { value: 'Environmental', label: 'Environmental' },
        { value: 'Safety', label: 'Safety' },
        { value: 'Product', label: 'Product' },
      ],
    },
    { name: 'version', label: 'Version', type: 'text' as const, required: true },
    { name: 'effectiveDate', label: 'Effective Date', type: 'date' as const, required: true },
    { name: 'reviewDate', label: 'Review Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Under Review', label: 'Under Review' },
        { value: 'Expired', label: 'Expired' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingStandard(null);
    setIsModalOpen(true);
  };

  const handleEdit = (standard: Standard) => {
    setEditingStandard(standard);
    setIsModalOpen(true);
  };

  const handleDelete = (standard: Standard) => {
    if (confirm(`Delete standard ${standard.standardCode}?`)) {
      setStandards(standards.filter((s) => s.id !== standard.id));
      toast.success('Standard deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingStandard) {
      setStandards(standards.map((s) => (s.id === editingStandard.id ? { ...s, ...data } : s)));
      toast.success('Standard updated successfully');
    } else {
      const newStandard: Standard = {
        id: Date.now().toString(),
        ...data,
      };
      setStandards([...standards, newStandard]);
      toast.success('Standard created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Quality Standards"
        description="Manage quality and compliance standards"
        columns={columns}
        data={standards}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search standards..."
        addButtonLabel="New Standard"
      />

      <FormModal
        title={editingStandard ? 'Edit Standard' : 'New Standard'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingStandard || {}}
      />
    </>
  );
}

