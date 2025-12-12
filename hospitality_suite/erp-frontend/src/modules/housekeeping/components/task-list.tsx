'use client';

import { useState } from 'react';
import { useHousekeepingTasks } from '../hooks/use-tasks';
import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { formatDate } from '@/shared/lib/utils';
import { Search, Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export function TaskList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { tasks, isLoading } = useHousekeepingTasks();

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    { 
      key: 'roomNumber', 
      header: 'Room', 
      sortable: true,
      render: (task: any) => (
        <div className="font-medium text-lg">{task.roomNumber}</div>
      )
    },
    { 
      key: 'type', 
      header: 'Type',
      render: (task: any) => (
        <Badge variant="outline">{task.type}</Badge>
      )
    },
    { 
      key: 'assignedTo', 
      header: 'Assigned To', 
      sortable: true 
    },
    { 
      key: 'priority', 
      header: 'Priority',
      render: (task: any) => (
        <Badge variant={
          task.priority === 'high' ? 'destructive' : 
          task.priority === 'medium' ? 'default' : 'secondary'
        }>
          {task.priority}
        </Badge>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (task: any) => (
        <Badge variant={
          task.status === 'completed' ? 'success' : 
          task.status === 'in-progress' ? 'default' : 'secondary'
        }>
          {task.status}
        </Badge>
      )
    },
    { 
      key: 'dueTime', 
      header: 'Due Time',
      render: (task: any) => (
        <div className="text-sm">{new Date(task.dueTime).toLocaleTimeString()}</div>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (task: any) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <CheckCircle className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const stats = [
    { label: 'Pending', value: tasks.filter(t => t.status === 'pending').length, icon: Clock, color: 'yellow' },
    { label: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, icon: AlertCircle, color: 'blue' },
    { label: 'Completed', value: tasks.filter(t => t.status === 'completed').length, icon: CheckCircle, color: 'green' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <stat.icon className={`h-10 w-10 text-${stat.color}-500`} />
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by room number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Task
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        <Table
          data={filteredTasks}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No tasks found"
        />
      </div>
    </div>
  );
}

