'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Service {
  id: string;
  serviceName: string;
  category: string;
  description: string;
  duration: number;
  price: number;
  bookings: number;
  status: string;
}

export default function ServicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [services, setServices] = useState<Service[]>([
    {
      id: '1',
      serviceName: 'Spa Treatment - Deluxe',
      category: 'Wellness',
      description: '90-minute premium spa experience',
      duration: 90,
      price: 250,
      bookings: 145,
      status: 'Active',
    },
    {
      id: '2',
      serviceName: 'Private Golf Lessons',
      category: 'Recreation',
      description: '1-hour private golf instruction',
      duration: 60,
      price: 150,
      bookings: 89,
      status: 'Active',
    },
    {
      id: '3',
      serviceName: 'Wine Tasting Experience',
      category: 'Dining',
      description: 'Premium wine selection tasting',
      duration: 120,
      price: 95,
      bookings: 203,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'serviceName', label: 'Service Name' },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    {
      key: 'duration',
      label: 'Duration',
      render: (row: Service) => `${row.duration} min`,
    },
    {
      key: 'price',
      label: 'Price',
      render: (row: Service) => `$${row.price}`,
    },
    { key: 'bookings', label: 'Bookings' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Service) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'serviceName', label: 'Service Name', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Wellness', label: 'Wellness' },
        { value: 'Recreation', label: 'Recreation' },
        { value: 'Dining', label: 'Dining' },
        { value: 'Entertainment', label: 'Entertainment' },
        { value: 'Transportation', label: 'Transportation' },
      ],
    },
    { name: 'description', label: 'Description', type: 'textarea' as const, required: true },
    { name: 'duration', label: 'Duration (minutes)', type: 'number' as const, required: true },
    { name: 'price', label: 'Price', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingService(null);
    setIsModalOpen(true);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setIsModalOpen(true);
  };

  const handleDelete = (service: Service) => {
    if (confirm(`Delete service ${service.serviceName}?`)) {
      setServices(services.filter((s) => s.id !== service.id));
      toast.success('Service deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingService) {
      setServices(services.map((s) => (s.id === editingService.id ? { ...s, ...data } : s)));
      toast.success('Service updated successfully');
    } else {
      const newService: Service = {
        id: Date.now().toString(),
        bookings: 0,
        ...data,
      };
      setServices([...services, newService]);
      toast.success('Service created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Services"
        description="Manage bookable services and experiences"
        columns={columns}
        data={services}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search services..."
        addButtonLabel="New Service"
      />

      <FormModal
        title={editingService ? 'Edit Service' : 'New Service'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingService || {}}
      />
    </>
  );
}
