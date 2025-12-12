'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface ServiceCategory {
  id: string;
  categoryName: string;
  description: string;
  services: number;
  icon: string;
  status: string;
}

export default function ServiceCategoriesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null);

  const [categories, setCategories] = useState<ServiceCategory[]>([
    {
      id: '1',
      categoryName: 'Wellness',
      description: 'Spa, massage, and wellness services',
      services: 12,
      icon: '🧘',
      status: 'Active',
    },
    {
      id: '2',
      categoryName: 'Recreation',
      description: 'Sports, golf, and recreational activities',
      services: 8,
      icon: '⛳',
      status: 'Active',
    },
    {
      id: '3',
      categoryName: 'Dining',
      description: 'Restaurant reservations and culinary experiences',
      services: 15,
      icon: '🍽️',
      status: 'Active',
    },
  ]);

  const columns = [
    {
      key: 'icon',
      label: 'Icon',
      render: (row: ServiceCategory) => <span className="text-2xl">{row.icon}</span>,
    },
    { key: 'categoryName', label: 'Category Name' },
    { key: 'description', label: 'Description' },
    { key: 'services', label: 'Services' },
    {
      key: 'status',
      label: 'Status',
      render: (row: ServiceCategory) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'categoryName', label: 'Category Name', type: 'text' as const, required: true },
    { name: 'description', label: 'Description', type: 'textarea' as const, required: true },
    { name: 'icon', label: 'Icon (emoji)', type: 'text' as const, placeholder: '🧘' },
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
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEdit = (category: ServiceCategory) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleDelete = (category: ServiceCategory) => {
    if (confirm(`Delete category ${category.categoryName}?`)) {
      setCategories(categories.filter((c) => c.id !== category.id));
      toast.success('Category deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingCategory) {
      setCategories(categories.map((c) => (c.id === editingCategory.id ? { ...c, ...data } : c)));
      toast.success('Category updated successfully');
    } else {
      const newCategory: ServiceCategory = {
        id: Date.now().toString(),
        services: 0,
        ...data,
      };
      setCategories([...categories, newCategory]);
      toast.success('Category created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Service Categories"
        description="Organize services into categories"
        columns={columns}
        data={categories}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search categories..."
        addButtonLabel="New Category"
      />

      <FormModal
        title={editingCategory ? 'Edit Category' : 'New Category'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingCategory || {}}
      />
    </>
  );
}
