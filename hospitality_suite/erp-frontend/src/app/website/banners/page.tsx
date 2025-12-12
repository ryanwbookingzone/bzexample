'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Banner {
  id: string;
  title: string;
  position: string;
  linkUrl: string;
  startDate: string;
  endDate: string;
  clicks: number;
  status: string;
}

export default function BannersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const [banners, setBanners] = useState<Banner[]>([
    {
      id: '1',
      title: 'Holiday Season Special - 30% Off',
      position: 'Homepage Hero',
      linkUrl: '/offers/holiday-2025',
      startDate: '2025-12-01',
      endDate: '2025-12-31',
      clicks: 1245,
      status: 'Active',
    },
    {
      id: '2',
      title: 'New Spa Opening',
      position: 'Sidebar',
      linkUrl: '/spa/new',
      startDate: '2025-11-15',
      endDate: '2025-12-15',
      clicks: 892,
      status: 'Active',
    },
    {
      id: '3',
      title: 'Summer Events Preview',
      position: 'Homepage Hero',
      linkUrl: '/events/summer',
      startDate: '2026-06-01',
      endDate: '2026-08-31',
      clicks: 0,
      status: 'Scheduled',
    },
  ]);

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'position', label: 'Position' },
    { key: 'linkUrl', label: 'Link URL' },
    { key: 'startDate', label: 'Start Date' },
    { key: 'endDate', label: 'End Date' },
    { key: 'clicks', label: 'Clicks' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Banner) => (
        <StatusBadge
          status={row.status}
          variant={row.status === 'Active' ? 'success' : row.status === 'Scheduled' ? 'neutral' : 'error'}
        />
      ),
    },
  ];

  const formFields = [
    { name: 'title', label: 'Banner Title', type: 'text' as const, required: true },
    {
      name: 'position',
      label: 'Position',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Homepage Hero', label: 'Homepage Hero' },
        { value: 'Sidebar', label: 'Sidebar' },
        { value: 'Footer', label: 'Footer' },
        { value: 'Popup', label: 'Popup' },
      ],
    },
    { name: 'linkUrl', label: 'Link URL', type: 'text' as const, required: true },
    { name: 'startDate', label: 'Start Date', type: 'date' as const, required: true },
    { name: 'endDate', label: 'End Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Scheduled', label: 'Scheduled' },
        { value: 'Expired', label: 'Expired' },
        { value: 'Paused', label: 'Paused' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingBanner(null);
    setIsModalOpen(true);
  };

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner);
    setIsModalOpen(true);
  };

  const handleDelete = (banner: Banner) => {
    if (confirm(`Delete banner ${banner.title}?`)) {
      setBanners(banners.filter((b) => b.id !== banner.id));
      toast.success('Banner deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingBanner) {
      setBanners(banners.map((b) => (b.id === editingBanner.id ? { ...b, ...data } : b)));
      toast.success('Banner updated successfully');
    } else {
      const newBanner: Banner = {
        id: Date.now().toString(),
        clicks: 0,
        ...data,
      };
      setBanners([...banners, newBanner]);
      toast.success('Banner created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Website Banners"
        description="Manage promotional banners and advertisements"
        columns={columns}
        data={banners}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search banners..."
        addButtonLabel="New Banner"
      />

      <FormModal
        title={editingBanner ? 'Edit Banner' : 'New Banner'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingBanner || {}}
      />
    </>
  );
}

