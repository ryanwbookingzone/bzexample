'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface NCR {
  id: string;
  ncrNumber: string;
  product: string;
  defectType: string;
  quantity: number;
  reportedBy: string;
  reportedDate: string;
  status: string;
}

export default function NCRPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNCR, setEditingNCR] = useState<NCR | null>(null);

  const [ncrs, setNcrs] = useState<NCR[]>([
    {
      id: '1',
      ncrNumber: 'NCR-2025-001',
      product: 'Custom Furniture Set',
      defectType: 'Surface Scratch',
      quantity: 2,
      reportedBy: 'Inspector A',
      reportedDate: '2025-11-19',
      status: 'Open',
    },
    {
      id: '2',
      ncrNumber: 'NCR-2025-002',
      product: 'Lobby Seating Units',
      defectType: 'Loose Hardware',
      quantity: 8,
      reportedBy: 'Inspector B',
      reportedDate: '2025-11-18',
      status: 'In Review',
    },
    {
      id: '3',
      ncrNumber: 'NCR-2025-003',
      product: 'Conference Table - Large',
      defectType: 'Paint Imperfection',
      quantity: 1,
      reportedBy: 'Inspector A',
      reportedDate: '2025-11-15',
      status: 'Resolved',
    },
  ]);

  const columns = [
    { key: 'ncrNumber', label: 'NCR #' },
    { key: 'product', label: 'Product' },
    { key: 'defectType', label: 'Defect Type' },
    { key: 'quantity', label: 'Qty' },
    { key: 'reportedBy', label: 'Reported By' },
    { key: 'reportedDate', label: 'Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row: NCR) => (
        <StatusBadge
          status={row.status}
          variant={
            row.status === 'Resolved'
              ? 'success'
              : row.status === 'In Review'
              ? 'warning'
              : 'error'
          }
        />
      ),
    },
  ];

  const formFields = [
    { name: 'ncrNumber', label: 'NCR Number', type: 'text' as const, required: true },
    { name: 'product', label: 'Product', type: 'text' as const, required: true },
    {
      name: 'defectType',
      label: 'Defect Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Surface Scratch', label: 'Surface Scratch' },
        { value: 'Loose Hardware', label: 'Loose Hardware' },
        { value: 'Paint Imperfection', label: 'Paint Imperfection' },
        { value: 'Dimension Error', label: 'Dimension Error' },
        { value: 'Material Defect', label: 'Material Defect' },
      ],
    },
    { name: 'quantity', label: 'Quantity', type: 'number' as const, required: true },
    { name: 'reportedBy', label: 'Reported By', type: 'text' as const, required: true },
    { name: 'reportedDate', label: 'Reported Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Open', label: 'Open' },
        { value: 'In Review', label: 'In Review' },
        { value: 'Resolved', label: 'Resolved' },
        { value: 'Closed', label: 'Closed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingNCR(null);
    setIsModalOpen(true);
  };

  const handleEdit = (ncr: NCR) => {
    setEditingNCR(ncr);
    setIsModalOpen(true);
  };

  const handleDelete = (ncr: NCR) => {
    if (confirm(`Delete NCR ${ncr.ncrNumber}?`)) {
      setNcrs(ncrs.filter((n) => n.id !== ncr.id));
      toast.success('NCR deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingNCR) {
      setNcrs(ncrs.map((n) => (n.id === editingNCR.id ? { ...n, ...data } : n)));
      toast.success('NCR updated successfully');
    } else {
      const newNCR: NCR = {
        id: Date.now().toString(),
        ...data,
      };
      setNcrs([...ncrs, newNCR]);
      toast.success('NCR created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Non-Conformance Reports (NCR)"
        description="Track and manage quality non-conformances"
        columns={columns}
        data={ncrs}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search NCRs..."
        addButtonLabel="New NCR"
      />

      <FormModal
        title={editingNCR ? 'Edit NCR' : 'New NCR'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingNCR || {}}
      />
    </>
  );
}

