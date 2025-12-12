'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Venue {
  id: string;
  venueName: string;
  type: string;
  capacity: number;
  hourlyRate: number;
  amenities: string;
  bookings: number;
  status: string;
}

export default function VenuesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);

  const [venues, setVenues] = useState<Venue[]>([
    {
      id: '1',
      venueName: 'Grand Ballroom',
      type: 'Event Hall',
      capacity: 500,
      hourlyRate: 1500,
      amenities: 'AV System, Stage, Dance Floor',
      bookings: 24,
      status: 'Active',
    },
    {
      id: '2',
      venueName: 'Executive Conference Room',
      type: 'Meeting Room',
      capacity: 30,
      hourlyRate: 200,
      amenities: 'Video Conferencing, Whiteboard',
      bookings: 156,
      status: 'Active',
    },
    {
      id: '3',
      venueName: 'Rooftop Terrace',
      type: 'Outdoor',
      capacity: 150,
      hourlyRate: 800,
      amenities: 'Outdoor Furniture, Bar Area',
      bookings: 18,
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'venueName', label: 'Venue Name' },
    { key: 'type', label: 'Type' },
    { key: 'capacity', label: 'Capacity' },
    {
      key: 'hourlyRate',
      label: 'Hourly Rate',
      render: (row: Venue) => `$${row.hourlyRate}`,
    },
    { key: 'amenities', label: 'Amenities' },
    { key: 'bookings', label: 'Bookings (YTD)' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Venue) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'venueName', label: 'Venue Name', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Event Hall', label: 'Event Hall' },
        { value: 'Meeting Room', label: 'Meeting Room' },
        { value: 'Conference Room', label: 'Conference Room' },
        { value: 'Outdoor', label: 'Outdoor' },
        { value: 'Theater', label: 'Theater' },
      ],
    },
    { name: 'capacity', label: 'Capacity', type: 'number' as const, required: true },
    { name: 'hourlyRate', label: 'Hourly Rate', type: 'number' as const, required: true },
    { name: 'amenities', label: 'Amenities', type: 'textarea' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Maintenance', label: 'Maintenance' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingVenue(null);
    setIsModalOpen(true);
  };

  const handleEdit = (venue: Venue) => {
    setEditingVenue(venue);
    setIsModalOpen(true);
  };

  const handleDelete = (venue: Venue) => {
    if (confirm(`Delete venue ${venue.venueName}?`)) {
      setVenues(venues.filter((v) => v.id !== venue.id));
      toast.success('Venue deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingVenue) {
      setVenues(venues.map((v) => (v.id === editingVenue.id ? { ...v, ...data } : v)));
      toast.success('Venue updated successfully');
    } else {
      const newVenue: Venue = {
        id: Date.now().toString(),
        bookings: 0,
        ...data,
      };
      setVenues([...venues, newVenue]);
      toast.success('Venue created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Venues"
        description="Manage event venues and meeting spaces"
        columns={columns}
        data={venues}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search venues..."
        addButtonLabel="New Venue"
      />

      <FormModal
        title={editingVenue ? 'Edit Venue' : 'New Venue'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingVenue || {}}
      />
    </>
  );
}
