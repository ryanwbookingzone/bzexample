'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  lastLogin: string;
  status: string;
}

export default function UsersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@stadiumresort.com',
      role: 'Administrator',
      department: 'IT',
      lastLogin: '2025-11-19 10:30',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@stadiumresort.com',
      role: 'Manager',
      department: 'Operations',
      lastLogin: '2025-11-19 09:15',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Mike Davis',
      email: 'mike.d@stadiumresort.com',
      role: 'Staff',
      department: 'Front Desk',
      lastLogin: '2025-11-18 16:45',
      status: 'Active',
    },
  ]);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'department', label: 'Department' },
    { key: 'lastLogin', label: 'Last Login' },
    {
      key: 'status',
      label: 'Status',
      render: (row: User) => (
        <StatusBadge status={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
      ),
    },
  ];

  const formFields = [
    { name: 'name', label: 'Full Name', type: 'text' as const, required: true },
    { name: 'email', label: 'Email', type: 'email' as const, required: true },
    {
      name: 'role',
      label: 'Role',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Administrator', label: 'Administrator' },
        { value: 'Manager', label: 'Manager' },
        { value: 'Staff', label: 'Staff' },
        { value: 'Read Only', label: 'Read Only' },
      ],
    },
    {
      name: 'department',
      label: 'Department',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'IT', label: 'IT' },
        { value: 'Operations', label: 'Operations' },
        { value: 'Front Desk', label: 'Front Desk' },
        { value: 'Housekeeping', label: 'Housekeeping' },
        { value: 'Finance', label: 'Finance' },
        { value: 'Sales', label: 'Sales' },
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
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = (user: User) => {
    if (confirm(`Delete user ${user.name}?`)) {
      setUsers(users.filter((u) => u.id !== user.id));
      toast.success('User deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...data } : u)));
      toast.success('User updated successfully');
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        lastLogin: 'Never',
        ...data,
      };
      setUsers([...users, newUser]);
      toast.success('User created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="User Management"
        description="Manage system users and their access"
        columns={columns}
        data={users}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search users..."
        addButtonLabel="New User"
      />

      <FormModal
        title={editingUser ? 'Edit User' : 'New User'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingUser || {}}
      />
    </>
  );
}
