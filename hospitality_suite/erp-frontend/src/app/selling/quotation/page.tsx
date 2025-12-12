'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Quotation {
  id: string;
  quoteNumber: string;
  customer: string;
  date: string;
  validUntil: string;
  total: number;
  status: string;
}

export default function QuotationPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuote, setEditingQuote] = useState<Quotation | null>(null);

  const [quotations, setQuotations] = useState<Quotation[]>([
    {
      id: '1',
      quoteNumber: 'QT-2025-001',
      customer: 'Marriott International',
      date: '2025-01-10',
      validUntil: '2025-02-10',
      total: 125000,
      status: 'Open',
    },
    {
      id: '2',
      quoteNumber: 'QT-2025-002',
      customer: 'Hilton Hotels',
      date: '2025-01-12',
      validUntil: '2025-02-12',
      total: 89500,
      status: 'Accepted',
    },
    {
      id: '3',
      quoteNumber: 'QT-2025-003',
      customer: 'Hyatt Corporation',
      date: '2025-01-14',
      validUntil: '2025-02-14',
      total: 156000,
      status: 'Rejected',
    },
  ]);

  const columns = [
    { key: 'quoteNumber', label: 'Quote #' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Date' },
    { key: 'validUntil', label: 'Valid Until' },
    {
      key: 'total',
      label: 'Total',
      render: (row: Quotation) => `$${row.total.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Quotation) => {
        const variant =
          row.status === 'Accepted' ? 'success' : row.status === 'Rejected' ? 'danger' : 'warning';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'quoteNumber', label: 'Quote Number', type: 'text' as const, required: true },
    { name: 'customer', label: 'Customer', type: 'text' as const, required: true },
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

  const handleEdit = (quote: Quotation) => {
    setEditingQuote(quote);
    setIsModalOpen(true);
  };

  const handleDelete = (quote: Quotation) => {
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
      const newQuote: Quotation = {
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
        title="Quotations"
        description="Create and manage customer quotations and track acceptance"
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
