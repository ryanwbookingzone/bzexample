'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Tag {
  id: string;
  tagName: string;
  category: string;
  description: string;
  itemsTagged: number;
  color: string;
  status: string;
}

export default function TagsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);

  const [tags, setTags] = useState<Tag[]>([
    {
      id: '1',
      tagName: 'Luxury',
      category: 'Product Category',
      description: 'Premium and luxury offerings',
      itemsTagged: 45,
      color: '#9333EA',
      status: 'Active',
    },
    {
      id: '2',
      tagName: 'Dining',
      category: 'Service Type',
      description: 'Food and beverage services',
      itemsTagged: 89,
      color: '#F59E0B',
      status: 'Active',
    },
    {
      id: '3',
      tagName: 'Suite',
      category: 'Accommodation',
      description: 'Suite accommodations',
      itemsTagged: 32,
      color: '#3B82F6',
      status: 'Active',
    },
  ]);

  const columns = [
    {
      key: 'tagName',
      label: 'Tag Name',
      render: (row: Tag) => (
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: row.color }} />
          <span>{row.tagName}</span>
        </div>
      ),
    },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { key: 'itemsTagged', label: 'Items Tagged' },
    {
      key: 'status',
      label: 'Status',
      render: (row: Tag) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'tagName', label: 'Tag Name', type: 'text' as const, required: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Product Category', label: 'Product Category' },
        { value: 'Service Type', label: 'Service Type' },
        { value: 'Accommodation', label: 'Accommodation' },
        { value: 'Event Type', label: 'Event Type' },
        { value: 'Seasonal', label: 'Seasonal' },
      ],
    },
    { name: 'description', label: 'Description', type: 'text' as const, required: true },
    { name: 'color', label: 'Color (hex)', type: 'text' as const, placeholder: '#9333EA' },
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
    setEditingTag(null);
    setIsModalOpen(true);
  };

  const handleEdit = (tag: Tag) => {
    setEditingTag(tag);
    setIsModalOpen(true);
  };

  const handleDelete = (tag: Tag) => {
    if (confirm(`Delete tag ${tag.tagName}?`)) {
      setTags(tags.filter((t) => t.id !== tag.id));
      toast.success('Tag deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingTag) {
      setTags(tags.map((t) => (t.id === editingTag.id ? { ...t, ...data } : t)));
      toast.success('Tag updated successfully');
    } else {
      const newTag: Tag = {
        id: Date.now().toString(),
        itemsTagged: 0,
        ...data,
      };
      setTags([...tags, newTag]);
      toast.success('Tag created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Tags"
        description="Manage tags for organizing and categorizing items"
        columns={columns}
        data={tags}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search tags..."
        addButtonLabel="New Tag"
      />

      <FormModal
        title={editingTag ? 'Edit Tag' : 'New Tag'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTag || {}}
      />
    </>
  );
}
