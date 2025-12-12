'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface SupplierQuotation {
  id: string;
  quoteNumber: string;
  supplier: string;
  date: string;
  validUntil: string;
  total: number;
  status: string;
}

export default function SupplierQuotationPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuote, setEditingQuote] = useState<SupplierQuotation | null>(null);

  const [quotations, setQuotations] = useState<SupplierQuotation[]>([
    {
      id: '1',
      quoteNumber: 'SQ-2025-001',
      supplier: 'Sysco Corporation',
      date: '2025-01-10',
      validUntil: '2025-02-10',
      total: 45000,
      status: 'Open',
    },
    {
      id: '2',
      quoteNumber: 'SQ-2025-002',
      supplier: 'US Foods',
      date: '2025-01-12',
      validUntil: '2025-02-12',
      total: 32500,
      status: 'Accepted',
    },
    {
      id: '3',
      quoteNumber: 'SQ-2025-003',
      supplier: 'Performance Food Group',
      date: '2025-01-14',
      validUntil: '2025-02-14',
      total: 56000,
      status: 'Rejected',
    },
  ]);

  const columns = [
    { key: 'quoteNumber', label: 'Quote #' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'date', label: 'Date' },
    { key: 'validUntil', label: 'Valid Until' },
    {
      key: 'total',
      label: 'Total',
      render: (row: SupplierQuotation) => `$${row.total.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: SupplierQuotation) => {
        const variant =
          row.status === 'Accepted' ? 'success' : row.status === 'Rejected' ? 'danger' : 'warning';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'quoteNumber', label: 'Quote Number', type: 'text' as const, required: true },
    { name: 'supplier', label: 'Supplier', type: 'text' as const, required: true },
    { name: 'date', label: 'Quote Date', type: 'date' as const, required: true },
    { name: 'validUntil', label: 'Valid Until', type: 'date' as const, required: true },
    { name: 'total', label: 'Total Amount', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Open', label: 'Open' },
        { value: 'Accepted', label: 'Accepted' },
        { value: 'Rejected', label: 'Rejected' },
        { value: 'Expired', label: 'Expired' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingQuote(null);
    setIsModalOpen(true);
  };

  const handleEdit = (quote: SupplierQuotation) => {
    setEditingQuote(quote);
    setIsModalOpen(true);
  };

  const handleDelete = (quote: SupplierQuotation) => {
    if (confirm(`Delete quotation ${quote.quoteNumber}?`)) {
      setQuotations(quotations.filter((q) => q.id !== quote.id));
      toast.success('Quotation deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingQuote) {
      setQuotations(quotations.map((q) => (q.id === editingQuote.id ? { ...q, ...data } : q)));
      toast.success('Quotation updated successfully');
    } else {
      const newQuote: SupplierQuotation = {
        id: Date.now().toString(),
        ...data,
      };
      setQuotations([...quotations, newQuote]);
      toast.success('Quotation created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Supplier Quotations"
        description="Manage supplier quotes and compare pricing"
        columns={columns}
        data={quotations}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search quotations..."
        addButtonLabel="New Quotation"
      />

      <FormModal
        title={editingQuote ? 'Edit Quotation' : 'New Quotation'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingQuote || {}}
      />
    </>
  );
}
