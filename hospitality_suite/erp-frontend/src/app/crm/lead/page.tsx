'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Lead {
  id: string;
  leadName: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  value: number;
  status: string;
}

export default function LeadPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const [leads, setLeads] = useState<Lead[]>([
    {
      id: '1',
      leadName: 'MGM Resorts Int.',
      company: 'MGM Resorts',
      email: 'procurement@mgmresorts.com',
      phone: '(702) 555-1234',
      source: 'Website',
      value: 250000,
      status: 'New',
    },
    {
      id: '2',
      leadName: 'Caesars Entertainment',
      company: 'Caesars',
      email: 'purchasing@caesars.com',
      phone: '(702) 555-2345',
      source: 'Referral',
      value: 180000,
      status: 'Qualified',
    },
    {
      id: '3',
      leadName: 'Wynn Resorts',
      company: 'Wynn',
      email: 'buyers@wynnresorts.com',
      phone: '(702) 555-3456',
      source: 'Trade Show',
      value: 320000,
      status: 'Contacted',
    },
  ]);

  const columns = [
    { key: 'leadName', label: 'Lead Name' },
    { key: 'company', label: 'Company' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'source', label: 'Source' },
    {
      key: 'value',
      label: 'Est. Value',
      render: (row: Lead) => `$${row.value.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Lead) => {
        const variant =
          row.status === 'Qualified' ? 'success' : row.status === 'Contacted' ? 'info' : 'warning';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'leadName', label: 'Lead Name', type: 'text' as const, required: true },
    { name: 'company', label: 'Company', type: 'text' as const, required: true },
    { name: 'email', label: 'Email', type: 'email' as const, required: true },
    { name: 'phone', label: 'Phone', type: 'text' as const, required: true },
    {
      name: 'source',
      label: 'Source',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Website', label: 'Website' },
        { value: 'Referral', label: 'Referral' },
        { value: 'Trade Show', label: 'Trade Show' },
        { value: 'Cold Call', label: 'Cold Call' },
        { value: 'Social Media', label: 'Social Media' },
      ],
    },
    { name: 'value', label: 'Estimated Value', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'New', label: 'New' },
        { value: 'Contacted', label: 'Contacted' },
        { value: 'Qualified', label: 'Qualified' },
        { value: 'Lost', label: 'Lost' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingLead(null);
    setIsModalOpen(true);
  };

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    setIsModalOpen(true);
  };

  const handleDelete = (lead: Lead) => {
    if (confirm(`Delete lead ${lead.leadName}?`)) {
      setLeads(leads.filter((l) => l.id !== lead.id));
      toast.success('Lead deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingLead) {
      setLeads(leads.map((l) => (l.id === editingLead.id ? { ...l, ...data } : l)));
      toast.success('Lead updated successfully');
    } else {
      const newLead: Lead = {
        id: Date.now().toString(),
        ...data,
      };
      setLeads([...leads, newLead]);
      toast.success('Lead created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Leads"
        description="Manage sales leads and track conversion pipeline"
        columns={columns}
        data={leads}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search leads..."
        addButtonLabel="New Lead"
      />

      <FormModal
        title={editingLead ? 'Edit Lead' : 'New Lead'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingLead || {}}
      />
    </>
  );
}
