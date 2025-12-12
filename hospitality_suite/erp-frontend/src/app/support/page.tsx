'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Ticket {
  id: string;
  subject: string;
  category: string;
  customer: string;
  priority: string;
  assignedTo: string;
  createdAt: string;
  status: string;
}

export default function SupportPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);

  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: '1',
      subject: 'Room air conditioning not working',
      category: 'Maintenance',
      customer: 'John Doe - Room 512',
      priority: 'High',
      assignedTo: 'Maintenance Team',
      createdAt: '2025-11-19 10:30',
      status: 'In Progress',
    },
    {
      id: '2',
      subject: 'Late checkout request',
      category: 'Guest Services',
      customer: 'Jane Smith - Room 308',
      priority: 'Medium',
      assignedTo: 'Front Desk',
      createdAt: '2025-11-19 09:15',
      status: 'Resolved',
    },
    {
      id: '3',
      subject: 'Missing item from minibar',
      category: 'Billing',
      customer: 'Bob Johnson - Room 721',
      priority: 'Low',
      assignedTo: 'Housekeeping',
      createdAt: '2025-11-18 16:45',
      status: 'Open',
    },
  ]);

  const columns = [
    { key: 'subject', label: 'Subject' },
    { key: 'category', label: 'Category' },
    { key: 'customer', label: 'Customer' },
    {
      key: 'priority',
      label: 'Priority',
      render: (row: Ticket) => (
        <StatusBadge
          status={row.priority}
          variant={row.priority === 'High' ? 'error' : row.priority === 'Medium' ? 'warning' : 'neutral'}
        />
      ),
    },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'createdAt', label: 'Created' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Ticket) => (
        <StatusBadge
          status={row.status}
          variant={
            row.status === 'Resolved' ? 'success' : row.status === 'In Progress' ? 'warning' : 'neutral'
          }
        />
      ),
    },
  ];

  const formFields = [
    { name: 'subject', label: 'Subject', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Maintenance', label: 'Maintenance' },
        { value: 'Guest Services', label: 'Guest Services' },
        { value: 'Billing', label: 'Billing' },
        { value: 'Technical', label: 'Technical' },
        { value: 'Other', label: 'Other' },
      ],
    },
    { name: 'customer', label: 'Customer', type: 'text' as const, required: true },
    {
      name: 'priority',
      label: 'Priority',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'High', label: 'High' },
        { value: 'Medium', label: 'Medium' },
        { value: 'Low', label: 'Low' },
      ],
    },
    { name: 'assignedTo', label: 'Assigned To', type: 'text' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Open', label: 'Open' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Resolved', label: 'Resolved' },
        { value: 'Closed', label: 'Closed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingTicket(null);
    setIsModalOpen(true);
  };

  const handleEdit = (ticket: Ticket) => {
    setEditingTicket(ticket);
    setIsModalOpen(true);
  };

  const handleDelete = (ticket: Ticket) => {
    if (confirm(`Delete ticket ${ticket.subject}?`)) {
      setTickets(tickets.filter((t) => t.id !== ticket.id));
      toast.success('Ticket deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingTicket) {
      setTickets(tickets.map((t) => (t.id === editingTicket.id ? { ...t, ...data } : t)));
      toast.success('Ticket updated successfully');
    } else {
      const newTicket: Ticket = {
        id: Date.now().toString(),
        createdAt: new Date().toLocaleString(),
        ...data,
      };
      setTickets([...tickets, newTicket]);
      toast.success('Ticket created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Support Tickets"
        description="Manage customer support requests and issues"
        columns={columns}
        data={tickets}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search tickets..."
        addButtonLabel="New Ticket"
      />

      <FormModal
        title={editingTicket ? 'Edit Ticket' : 'New Ticket'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTicket || {}}
      />
    </>
  );
}
