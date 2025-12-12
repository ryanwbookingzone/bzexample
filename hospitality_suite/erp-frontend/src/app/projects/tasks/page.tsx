'use client';

import React, { useState } from 'react';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { FormModal } from '@/components/shared/form-modal';
import { toast } from 'react-hot-toast';

interface Task {
  id: string;
  taskName: string;
  project: string;
  assignedTo: string;
  dueDate: string;
  priority: string;
  progress: number;
  status: string;
}

export default function TasksPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      taskName: 'Foundation Inspection',
      project: 'Grand Stadium Renovation',
      assignedTo: 'Construction Team A',
      dueDate: '2025-11-25',
      priority: 'High',
      progress: 90,
      status: 'In Progress',
    },
    {
      id: '2',
      taskName: 'Electrical Wiring - Floor 3',
      project: 'Hotel Wing Expansion',
      assignedTo: 'Electrical Crew',
      dueDate: '2025-12-10',
      priority: 'Medium',
      progress: 45,
      status: 'In Progress',
    },
    {
      id: '3',
      taskName: 'Final Walkthrough',
      project: 'Parking Structure Phase 2',
      assignedTo: 'Quality Team',
      dueDate: '2025-02-20',
      priority: 'High',
      progress: 100,
      status: 'Completed',
    },
  ]);

  const columns = [
    { key: 'taskName', label: 'Task Name' },
    { key: 'project', label: 'Project' },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'dueDate', label: 'Due Date' },
    {
      key: 'priority',
      label: 'Priority',
      render: (row: Task) => (
        <StatusBadge
          status={row.priority}
          variant={row.priority === 'High' ? 'error' : row.priority === 'Medium' ? 'warning' : 'neutral'}
        />
      ),
    },
    {
      key: 'progress',
      label: 'Progress',
      render: (row: Task) => `${row.progress}%`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row: Task) => (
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
    { name: 'taskName', label: 'Task Name', type: 'text' as const, required: true },
    { name: 'project', label: 'Project', type: 'text' as const, required: true },
    { name: 'assignedTo', label: 'Assigned To', type: 'text' as const, required: true },
    { name: 'dueDate', label: 'Due Date', type: 'date' as const, required: true },
    {
      name: 'priority',
      label: 'Priority',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'High', label: 'High' },
        { value: 'Medium', label: 'Medium' },
        { value: 'Low', label: 'Low' },
      ],
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Not Started', label: 'Not Started' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
      ],
    },
  ];

  const handleAdd = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDelete = (task: Task) => {
    if (confirm(`Delete task ${task.taskName}?`)) {
      setTasks(tasks.filter((t) => t.id !== task.id));
      toast.success('Task deleted successfully');
    }
  };

  const handleSubmit = (data: Record<string, any>) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t)));
      toast.success('Task updated successfully');
    } else {
      const newTask: Task = {
        id: Date.now().toString(),
        progress: 0,
        ...data,
      };
      setTasks([...tasks, newTask]);
      toast.success('Task created successfully');
    }
  };

  return (
    <>
      <DataTable
        title="Project Tasks"
        description="Manage project tasks and assignments"
        columns={columns}
        data={tasks}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchPlaceholder="Search tasks..."
        addButtonLabel="New Task"
      />

      <FormModal
        title={editingTask ? 'Edit Task' : 'New Task'}
        fields={formFields}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTask || {}}
      />
    </>
  );
}

