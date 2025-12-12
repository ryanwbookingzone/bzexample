'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface MenuItem {
  id: string;
  label: string;
  url: string;
  parent: string;
  order: number;
  target: string;
  status: string;
}

export default function WebsiteMenuPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: '1',
      label: 'Home',
      url: '/',
      parent: '-',
      order: 1,
      target: '_self',
      status: 'Active',
    },
    {
      id: '2',
      label: 'Accommodations',
      url: '/rooms',
      parent: '-',
      order: 2,
      target: '_self',
      status: 'Active',
    },
    {
      id: '3',
      label: 'Luxury Suites',
      url: '/rooms/suites',
      parent: 'Accommodations',
      order: 3,
      target: '_self',
      status: 'Active',
    },
    {
      id: '4',
      label: 'Standard Rooms',
      url: '/rooms/standard',
      parent: 'Accommodations',
      order: 4,
      target: '_self',
      status: 'Active',
    },
    {
      id: '5',
      label: 'Dining',
      url: '/dining',
      parent: '-',
      order: 5,
      target: '_self',
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'label', label: 'Label' },
    { key: 'url', label: 'URL' },
    { key: 'parent', label: 'Parent' },
    { key: 'order', label: 'Order' },
    { key: 'target', label: 'Target' },
    {
      key: 'status',
      label: 'Status',
      render: (row: MenuItem) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'label', label: 'Label', type: 'text' as const, required: true },
    { name: 'url', label: 'URL', type: 'text' as const, required: true },
    { name: 'parent', label: 'Parent Menu Item', type: 'text' as const, placeholder: '-' },
    { name: 'order', label: 'Display Order', type: 'number' as const, required: true },
    {
      name: 'target',
      label: 'Link Target',
      type: 'select' as const,
      required: true,
      options: [
        { value: '_self', label: 'Same Window' },
        { value: '_blank', label: 'New Window' },
      ],
    },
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
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item: MenuItem) => {
    if (confirm(`Delete menu item ${item.label}?`)) {
      setMenuItems(menuItems.filter((m) => m.id !== item.id));
      toast.success('Menu item deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingItem) {
      setMenuItems(menuItems.map((m) => (m.id === editingItem.id ? { ...m, ...data } : m)));
      toast.success('Menu item updated successfully');
    } else {
      const newItem: MenuItem = {
        id: Date.now().toString(),
        ...data,
      };
      setMenuItems([...menuItems, newItem]);
      toast.success('Menu item created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Website Navigation Menu"
        description="Manage your website navigation structure"
        columns={columns}
        data={menuItems}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search menu items..."
        addButtonLabel="New Menu Item"
      />

      <FormModal
        title={editingItem ? 'Edit Menu Item' : 'New Menu Item'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingItem || {}}
      />
    </>
  );
}

