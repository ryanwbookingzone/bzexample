'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface MaterialRequest {
  id: string;
  requestNumber: string;
  requestedBy: string;
  department: string;
  date: string;
  items: number;
  totalValue: number;
  status: string;
}

export default function MaterialRequestPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRequest, setEditingRequest] = useState<MaterialRequest | null>(null);

  const [requests, setRequests] = useState<MaterialRequest[]>([
    {
      id: '1',
      requestNumber: 'MR-2025-001',
      requestedBy: 'Housekeeping Dept',
      department: 'Operations',
      date: '2025-01-15',
      items: 15,
      totalValue: 2500,
      status: 'Approved',
    },
    {
      id: '2',
      requestNumber: 'MR-2025-002',
      requestedBy: 'F&B Manager',
      department: 'Food & Beverage',
      date: '2025-01-16',
      items: 20,
      totalValue: 4500,
      status: 'Pending',
    },
    {
      id: '3',
      requestNumber: 'MR-2025-003',
      requestedBy: 'Maintenance Team',
      department: 'Engineering',
      date: '2025-01-17',
      items: 8,
      totalValue: 1800,
      status: 'Issued',
    },
  ]);

  const columns = [
    { key: 'requestNumber', label: 'Request #' },
    { key: 'requestedBy', label: 'Requested By' },
    { key: 'department', label: 'Department' },
    { key: 'date', label: 'Request Date' },
    { key: 'items', label: 'Items' },
    {
      key: 'totalValue',
      label: 'Total Value',
      render: (row: MaterialRequest) => `$${row.totalValue.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: MaterialRequest) => {
        const variant =
          row.status === 'Approved'
            ? 'success'
            : row.status === 'Issued'
            ? 'info'
            : row.status === 'Rejected'
            ? 'danger'
            : 'warning';
        return <StatusBadge status={row.status} variant={variant} />;
      },
    },
  ];

  const formFields = [
    { name: 'requestNumber', label: 'Request Number', type: 'text' as const, required: true },
    { name: 'requestedBy', label: 'Requested By', type: 'text' as const, required: true },
    {
      name: 'department',
      label: 'Department',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Operations', label: 'Operations' },
        { value: 'Food & Beverage', label: 'Food & Beverage' },
        { value: 'Engineering', label: 'Engineering' },
        { value: 'Housekeeping', label: 'Housekeeping' },
        { value: 'Front Desk', label: 'Front Desk' },
      ],
    },
    { name: 'date', label: 'Request Date', type: 'date' as const, required: true },
    { name: 'items', label: 'Number of Items', type: 'number' as const, required: true },
    { name: 'totalValue', label: 'Total Value', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Pending', label: 'Pending' },
        { value: 'Approved', label: 'Approved' },
        { value: 'Rejected', label: 'Rejected' },
        { value: 'Issued', label: 'Issued' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingRequest(null);
    setIsModalOpen(true);
  };

  const handleEdit = (request: MaterialRequest) => {
    setEditingRequest(request);
    setIsModalOpen(true);
  };

  const handleDelete = (request: MaterialRequest) => {
    if (confirm(`Delete material request ${request.requestNumber}?`)) {
      setRequests(requests.filter((r) => r.id !== request.id));
      toast.success('Material request deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingRequest) {
      setRequests(requests.map((r) => (r.id === editingRequest.id ? { ...r, ...data } : r)));
      toast.success('Material request updated successfully');
    } else {
      const newRequest: MaterialRequest = {
        id: Date.now().toString(),
        ...data,
      };
      setRequests([...requests, newRequest]);
      toast.success('Material request created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Material Requests"
        description="Manage material requisitions and track approvals"
        columns={columns}
        data={requests}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search material requests..."
        addButtonLabel="New Request"
      />

      <FormModal
        title={editingRequest ? 'Edit Material Request' : 'New Material Request'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingRequest || {}}
      />
    </>
  );
}
