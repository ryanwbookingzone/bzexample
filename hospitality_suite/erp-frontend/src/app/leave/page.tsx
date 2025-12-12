'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Calendar } from 'lucide-react';

export default function LeavePage() {
  return (
    <ModuleComingSoon
      icon={Calendar}
      moduleName="Leave Management"
      description="Streamlined leave application, approval workflows, and balance tracking for all leave types."
      estimatedCompletion="Q2 2026"
      features={[
        'Leave Application',
        'Multi-level Approval Workflow',
        'Leave Balance Tracking',
        'Leave Type Configuration',
        'Leave Encashment',
        'Compensatory Off Management',
        'Holiday List Management',
        'Leave Calendar View',
        'Carry Forward Rules',
        'Leave Reports',
        'Email Notifications',
        'Mobile Leave Application'
      ]}
      relatedModules={[
        { name: 'HR', href: '/hr' },
        { name: 'Attendance', href: '/attendance' },
        { name: 'Payroll', href: '/payroll' }
      ]}
    />
  );
}

