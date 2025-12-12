'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface CAPA {
  id: string;
  capaNumber: string;
  title: string;
  type: string;
  priority: string;
  assignedTo: string;
  dueDate: string;
  status: string;
}

export default function CAPAPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCAPA, setEditingCAPA] = useState<CAPA | null>(null);

  const [capas, setCapas] = useState<CAPA[]>([
    {
      id: '1',
      capaNumber: 'CAPA-2025-001',
      title: 'Implement new sanding process',
      type: 'Corrective Action',
      priority: 'High',
      assignedTo: 'Production Manager',
      dueDate: '2025-12-01',
      status: 'In Progress',
    },
    {
      id: '2',
      capaNumber: 'CAPA-2025-002',
      title: 'Update inspection checklist',
      type: 'Preventive Action',
      priority: 'Medium',
      assignedTo: 'Quality Manager',
      dueDate: '2025-11-30',
      status: 'Open',
    },
    {
      id: '3',
      capaNumber: 'CAPA-2025-003',
      title: 'Retrain staff on hardware assembly',
      type: 'Corrective Action',
      priority: 'High',
      assignedTo: 'HR Manager',
      dueDate: '2025-11-22',
      status: 'Completed',
    },
  ]);

  const columns = [
    { key: 'capaNumber', label: 'CAPA #' },
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type' },
    {
      key: 'priority',
      label: 'Priority',
      render: (row: CAPA) => (
        <StatusBadge
          status={row.priority}
          variant={row.priority === 'High' ? 'error' : row.priority === 'Medium' ? 'warning' : 'neutral'}
        />
      ),
    },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'status',
      label: 'Status',
      render: (row: CAPA) => (
        <StatusBadge
          status={row.status}
          variant={
            row.status === 'Completed'
              ? 'success'
              : row.status === 'In Progress'
              ? 'warning'
              : 'neutral'
          }
        />
      ),
    },
  ];

  const formFields = [
    { name: 'capaNumber', label: 'CAPA Number', type: 'text' as const, required: true },
    { name: 'title', label: 'Title', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Corrective Action', label: 'Corrective Action' },
        { value: 'Preventive Action', label: 'Preventive Action' },
      ],
    },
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
    { name: 'dueDate', label: 'Due Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Open', label: 'Open' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Closed', label: 'Closed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingCAPA(null);
    setIsModalOpen(true);
  };

  const handleEdit = (capa: CAPA) => {
    setEditingCAPA(capa);
    setIsModalOpen(true);
  };

  const handleDelete = (capa: CAPA) => {
    if (confirm(`Delete CAPA ${capa.capaNumber}?`)) {
      setCapas(capas.filter((c) => c.id !== capa.id));
      toast.success('CAPA deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingCAPA) {
      setCapas(capas.map((c) => (c.id === editingCAPA.id ? { ...c, ...data } : c)));
      toast.success('CAPA updated successfully');
    } else {
      const newCAPA: CAPA = {
        id: Date.now().toString(),
        ...data,
      };
      setCapas([...capas, newCAPA]);
      toast.success('CAPA created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Corrective & Preventive Actions (CAPA)"
        description="Manage corrective and preventive action plans"
        columns={columns}
        data={capas}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search CAPAs..."
        addButtonLabel="New CAPA"
      />

      <FormModal
        title={editingCAPA ? 'Edit CAPA' : 'New CAPA'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCAPA || {}}
      />
    </>
  );
}

