'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Feedback {
  id: string;
  customer: string;
  type: string;
  category: string;
  rating: number;
  message: string;
  submittedAt: string;
  status: string;
}

export default function FeedbackPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingFeedback, setViewingFeedback] = useState<Feedback | null>(null);

  const [feedback, setFeedback] = useState<Feedback[]>([
    {
      id: '1',
      customer: 'John Doe',
      type: 'Complaint',
      category: 'Room Service',
      rating: 2,
      message: 'Room service took over 2 hours. Very disappointing.',
      submittedAt: '2025-11-19 14:30',
      status: 'Open',
    },
    {
      id: '2',
      customer: 'Jane Smith',
      type: 'Compliment',
      category: 'Staff',
      rating: 5,
      message: 'Front desk staff was incredibly helpful and friendly!',
      submittedAt: '2025-11-19 11:20',
      status: 'Acknowledged',
    },
    {
      id: '3',
      customer: 'Bob Johnson',
      type: 'Suggestion',
      category: 'Amenities',
      rating: 4,
      message: 'Pool area could use more lounge chairs during peak hours.',
      submittedAt: '2025-11-18 18:45',
      status: 'Under Review',
    },
  ]);

  const columns = [
    { key: 'customer', label: 'Customer' },
    {
      key: 'type',
      label: 'Type',
      render: (row: Feedback) => (
        <StatusBadge
          status={row.type}
          variant={
            row.type === 'Complaint' ? 'error' : row.type === 'Compliment' ? 'success' : 'neutral'
          }
        />
      ),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'rating',
      label: 'Rating',
      render: (row: Feedback) => '⭐'.repeat(row.rating),
    },
    {
      key: 'message',
      label: 'Message',
      render: (row: Feedback) => row.message.substring(0, 50) + '...',
    },
    { key: 'submittedAt', label: 'Submitted' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Feedback) => (
        <StatusBadge
          status={row.status}
          variant={
            row.status === 'Acknowledged'
              ? 'success'
              : row.status === 'Under Review'
              ? 'warning'
              : 'neutral'
          }
        />
      ),
    },
  ];

  const formFields = [
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Open', label: 'Open' },
        { value: 'Under Review', label: 'Under Review' },
        { value: 'Acknowledged', label: 'Acknowledged' },
        { value: 'Resolved', label: 'Resolved' },
      ],
    },
  ];

  const handleView = (item: Feedback) => {
    setViewingFeedback(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item: Feedback) => {
    if (confirm(`Delete feedback from ${item.customer}?`)) {
      setFeedback(feedback.filter((f) => f.id !== item.id));
      toast.success('Feedback deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (viewingFeedback) {
      setFeedback(feedback.map((f) => (f.id === viewingFeedback.id ? { ...f, ...data } : f)));
      toast.success('Feedback status updated successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Customer Feedback"
        description="View and manage customer feedback and reviews"
        columns={columns}
        data={feedback}
        onEdit={handleView}
        onDelete={handleDelete}
        searchPlaceholder="Search feedback..."
        addButtonLabel=""
      />

      <FormModal
        title="Update Feedback Status"
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={viewingFeedback || {}}
      />
    </>
  );
}

