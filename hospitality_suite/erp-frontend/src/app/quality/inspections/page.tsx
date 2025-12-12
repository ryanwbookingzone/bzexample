'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Inspection {
  id: string;
  inspectionNumber: string;
  product: string;
  inspector: string;
  inspectionDate: string;
  passed: number;
  failed: number;
  result: string;
}

export default function InspectionsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingInspection, setEditingInspection] = useState<Inspection | null>(null);

  const [inspections, setInspections] = useState<Inspection[]>([
    {
      id: '1',
      inspectionNumber: 'INS-2025-001',
      product: 'Custom Furniture Set',
      inspector: 'Quality Team A',
      inspectionDate: '2025-11-19',
      passed: 23,
      failed: 2,
      result: 'Passed',
    },
    {
      id: '2',
      inspectionNumber: 'INS-2025-002',
      product: 'Conference Table - Large',
      inspector: 'Quality Team B',
      inspectionDate: '2025-11-15',
      passed: 10,
      failed: 0,
      result: 'Passed',
    },
    {
      id: '3',
      inspectionNumber: 'INS-2025-003',
      product: 'Lobby Seating Units',
      inspector: 'Quality Team A',
      inspectionDate: '2025-11-18',
      passed: 15,
      failed: 8,
      result: 'Failed',
    },
  ]);

  const columns = [
    { key: 'inspectionNumber', label: 'Inspection #' },
    { key: 'product', label: 'Product' },
    { key: 'inspector', label: 'Inspector' },
    { key: 'inspectionDate', label: 'Date' },
    {
      key: 'passed',
      label: 'Passed/Failed',
      render: (row: Inspection) => `${row.passed} / ${row.failed}`,
    },
    {
      key: 'result',
      label: 'Result',
      render: (row: Inspection) => (
        <StatusBadge
          status={row.result}
          variant={row.result === 'Passed' ? 'success' : 'error'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'inspectionNumber', label: 'Inspection Number', type: 'text' as const, required: true },
    { name: 'product', label: 'Product', type: 'text' as const, required: true },
    { name: 'inspector', label: 'Inspector', type: 'text' as const, required: true },
    { name: 'inspectionDate', label: 'Inspection Date', type: 'date' as const, required: true },
    { name: 'passed', label: 'Passed Count', type: 'number' as const, required: true },
    { name: 'failed', label: 'Failed Count', type: 'number' as const, required: true },
    {
      name: 'result',
      label: 'Result',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Passed', label: 'Passed' },
        { value: 'Failed', label: 'Failed' },
        { value: 'Pending', label: 'Pending' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingInspection(null);
    setIsModalOpen(true);
  };

  const handleEdit = (inspection: Inspection) => {
    setEditingInspection(inspection);
    setIsModalOpen(true);
  };

  const handleDelete = (inspection: Inspection) => {
    if (confirm(`Delete inspection ${inspection.inspectionNumber}?`)) {
      setInspections(inspections.filter((i) => i.id !== inspection.id));
      toast.success('Inspection deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingInspection) {
      setInspections(inspections.map((i) => (i.id === editingInspection.id ? { ...i, ...data } : i)));
      toast.success('Inspection updated successfully');
    } else {
      const newInspection: Inspection = {
        id: Date.now().toString(),
        ...data,
      };
      setInspections([...inspections, newInspection]);
      toast.success('Inspection created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Quality Inspections"
        description="Manage product quality inspections"
        columns={columns}
        data={inspections}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search inspections..."
        addButtonLabel="New Inspection"
      />

      <FormModal
        title={editingInspection ? 'Edit Inspection' : 'New Inspection'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingInspection || {}}
      />
    </>
  );
}

