'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Page {
  id: string;
  pageName: string;
  slug: string;
  views: number;
  lastModified: string;
  author: string;
  status: string;
}

export default function WebsitePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<Page | null>(null);

  const [pages, setPages] = useState<Page[]>([
    {
      id: '1',
      pageName: 'Home',
      slug: '/',
      views: 45231,
      lastModified: '2025-11-15',
      author: 'Marketing Team',
      status: 'Published',
    },
    {
      id: '2',
      pageName: 'Rooms & Suites',
      slug: '/rooms',
      views: 12453,
      lastModified: '2025-11-10',
      author: 'Content Team',
      status: 'Published',
    },
    {
      id: '3',
      pageName: 'Spa & Wellness',
      slug: '/spa',
      views: 8921,
      lastModified: '2025-11-18',
      author: 'Wellness Team',
      status: 'Published',
    },
    {
      id: '4',
      pageName: 'Holiday Special Offer',
      slug: '/offers/holiday-2025',
      views: 3412,
      lastModified: '2025-11-19',
      author: 'Marketing Team',
      status: 'Draft',
    },
  ]);

  const columns = [
    { key: 'pageName', label: 'Page Name' },
    { key: 'slug', label: 'URL Slug' },
    { key: 'views', label: 'Page Views' },
    { key: 'lastModified', label: 'Last Modified' },
    { key: 'author', label: 'Author' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Page) => (
        <StatusBadge status={row.status} variant={row.status === 'Published' ? 'success' : 'warning'} />
      ),
    },
  ];

  const formFields = [
    { name: 'pageName', label: 'Page Name', type: 'text' as const, required: true },
    { name: 'slug', label: 'URL Slug', type: 'text' as const, required: true, placeholder: '/about-us' },
    { name: 'author', label: 'Author', type: 'text' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Draft', label: 'Draft' },
        { value: 'Published', label: 'Published' },
        { value: 'Archived', label: 'Archived' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingPage(null);
    setIsModalOpen(true);
  };

  const handleEdit = (page: Page) => {
    setEditingPage(page);
    setIsModalOpen(true);
  };

  const handleDelete = (page: Page) => {
    if (confirm(`Delete page ${page.pageName}?`)) {
      setPages(pages.filter((p) => p.id !== page.id));
      toast.success('Page deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingPage) {
      setPages(
        pages.map((p) =>
          p.id === editingPage.id
            ? { ...p, ...data, lastModified: new Date().toISOString().split('T')[0] }
            : p
        )
      );
      toast.success('Page updated successfully');
    } else {
      const newPage: Page = {
        id: Date.now().toString(),
        views: 0,
        lastModified: new Date().toISOString().split('T')[0],
        ...data,
      };
      setPages([...pages, newPage]);
      toast.success('Page created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Website Pages"
        description="Manage your website content and pages"
        columns={columns}
        data={pages}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search pages..."
        addButtonLabel="New Page"
      />

      <FormModal
        title={editingPage ? 'Edit Page' : 'New Page'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingPage || {}}
      />
    </>
  );
}
