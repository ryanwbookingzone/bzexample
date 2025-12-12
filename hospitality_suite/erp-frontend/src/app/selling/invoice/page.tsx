'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { PaymentStatus } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Invoice {
  id: string;
  invoiceNumber: string;
  customer: string;
  date: string;
  dueDate: string;
  amount: number;
  paid: number;
  status: string;
}

export default function InvoicePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: '1',
      invoiceNumber: 'INV-2025-001',
      customer: 'Marriott International',
      date: '2025-01-15',
      dueDate: '2025-02-15',
      amount: 125000,
      paid: 125000,
      status: 'Paid',
    },
    {
      id: '2',
      invoiceNumber: 'INV-2025-002',
      customer: 'Hilton Hotels',
      date: '2025-01-16',
      dueDate: '2025-02-16',
      amount: 89500,
      paid: 0,
      status: 'Pending',
    },
    {
      id: '3',
      invoiceNumber: 'INV-2025-003',
      customer: 'Hyatt Corporation',
      date: '2024-12-20',
      dueDate: '2025-01-20',
      amount: 156000,
      paid: 0,
      status: 'Overdue',
    },
  ]);

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice #' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Invoice Date' },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'amount',
      label: 'Amount',
      render: (row: Invoice) => `$${row.amount.toLocaleString()}`,
    },
    {
      key: 'paid',
      label: 'Paid',
      render: (row: Invoice) => `$${row.paid.toLocaleString()}`,
    },
    {
      key: 'balance',
      label: 'Balance',
      render: (row: Invoice) => `$${(row.amount - row.paid).toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Invoice) => <PaymentStatus status={row.status} />,
    },
  ];

  const formFields = [
    { name: 'invoiceNumber', label: 'Invoice Number', type: 'text' as const, required: true },
    { name: 'customer', label: 'Customer', type: 'text' as const, required: true },
    { name: 'date', label: 'Invoice Date', type: 'date' as const, required: true },
    { name: 'dueDate', label: 'Due Date', type: 'date' as const, required: true },
    { name: 'amount', label: 'Amount', type: 'number' as const, required: true },
    { name: 'paid', label: 'Paid Amount', type: 'number' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'Paid', label: 'Paid' },
        { value: 'Overdue', label: 'Overdue' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingInvoice(null);
    setIsModalOpen(true);
  };

  const handleEdit = (invoice: Invoice) => {
    setEditingInvoice(invoice);
    setIsModalOpen(true);
  };

  const handleDelete = (invoice: Invoice) => {
    if (confirm(`Delete invoice ${invoice.invoiceNumber}?`)) {
      setInvoices(invoices.filter((i) => i.id !== invoice.id));
      toast.success('Invoice deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingInvoice) {
      setInvoices(invoices.map((i) => (i.id === editingInvoice.id ? { ...i, ...data } : i)));
      toast.success('Invoice updated successfully');
    } else {
      const newInvoice: Invoice = {
        id: Date.now().toString(),
        paid: 0,
        ...data,
      };
      setInvoices([...invoices, newInvoice]);
      toast.success('Invoice created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Sales Invoices"
        description="Manage customer invoices and track payments"
        columns={columns}
        data={invoices}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search invoices..."
        addButtonLabel="New Invoice"
      />

      <FormModal
        title={editingInvoice ? 'Edit Invoice' : 'New Invoice'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingInvoice || {}}
      />
    </>
  );
}
