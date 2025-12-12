'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Project {
  id: string;
  projectName: string;
  client: string;
  manager: string;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  progress: number;
  status: string;
}

export default function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [projects, setProjects] = useState<Project[]>([
    {
      id: '1',
      projectName: 'Grand Stadium Renovation',
      client: 'Sports Authority',
      manager: 'John Smith',
      budget: 2500000,
      spent: 1875000,
      startDate: '2025-01-15',
      endDate: '2025-12-31',
      progress: 75,
      status: 'In Progress',
    },
    {
      id: '2',
      projectName: 'Hotel Wing Expansion',
      client: 'Stadium Resort',
      manager: 'Sarah Johnson',
      budget: 1800000,
      spent: 450000,
      startDate: '2025-06-01',
      endDate: '2026-03-31',
      progress: 25,
      status: 'In Progress',
    },
    {
      id: '3',
      projectName: 'Parking Structure Phase 2',
      client: 'City Development',
      manager: 'Mike Davis',
      budget: 3200000,
      spent: 3180000,
      startDate: '2024-03-01',
      endDate: '2025-02-28',
      progress: 100,
      status: 'Completed',
    },
  ]);

  const columns = [
    { key: 'projectName', label: 'Project Name' },
    { key: 'client', label: 'Client' },
    { key: 'manager', label: 'Manager' },
    {
      key: 'budget',
      label: 'Budget',
      render: (row: Project) => `$${(row.budget / 1000).toFixed(0)}K`,
    },
    {
      key: 'spent',
      label: 'Spent',
      render: (row: Project) => `$${(row.spent / 1000).toFixed(0)}K`,
    },
    {
      key: 'progress',
      label: 'Progress',
      render: (row: Project) => `${row.progress}%`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Project) => (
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
    { name: 'projectName', label: 'Project Name', type: 'text' as const, required: true },
    { name: 'client', label: 'Client', type: 'text' as const, required: true },
    { name: 'manager', label: 'Project Manager', type: 'text' as const, required: true },
    { name: 'budget', label: 'Budget', type: 'number' as const, required: true },
    { name: 'startDate', label: 'Start Date', type: 'date' as const, required: true },
    { name: 'endDate', label: 'End Date', type: 'date' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Planning', label: 'Planning' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'On Hold', label: 'On Hold' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDelete = (project: Project) => {
    if (confirm(`Delete project ${project.projectName}?`)) {
      setProjects(projects.filter((p) => p.id !== project.id));
      toast.success('Project deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingProject) {
      setProjects(projects.map((p) => (p.id === editingProject.id ? { ...p, ...data } : p)));
      toast.success('Project updated successfully');
    } else {
      const newProject: Project = {
        id: Date.now().toString(),
        spent: 0,
        progress: 0,
        ...data,
      };
      setProjects([...projects, newProject]);
      toast.success('Project created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Projects"
        description="Manage construction and development projects"
        columns={columns}
        data={projects}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search projects..."
        addButtonLabel="New Project"
      />

      <FormModal
        title={editingProject ? 'Edit Project' : 'New Project'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingProject || {}}
      />
    </>
  );
}
