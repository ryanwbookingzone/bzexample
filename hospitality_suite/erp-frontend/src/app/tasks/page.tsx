'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { ClipboardCheck } from 'lucide-react';

export default function TasksPage() {
  return (
    <ModuleComingSoon
      icon={ClipboardCheck}
      moduleName="Task Management"
      description="Organize and track tasks with assignment, priorities, dependencies, and progress monitoring."
      estimatedCompletion="Q2 2026"
      features={[
        'Task Creation & Assignment',
        'Priority Management',
        'Task Dependencies',
        'Progress Tracking',
        'Due Date Management',
        'Recurring Tasks',
        'Task Comments & Attachments',
        'Task Templates',
        'Kanban Board View',
        'List & Calendar Views',
        'Task Notifications',
        'Productivity Reports'
      ]}
      relatedModules={[
        { name: 'Projects', href: '/projects' },
        { name: 'HR', href: '/hr' },
        { name: 'CRM', href: '/crm' }
      ]}
    />
  );
}

