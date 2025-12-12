'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Clock } from 'lucide-react';

export default function AttendancePage() {
  return (
    <ModuleComingSoon
      icon={Clock}
      moduleName="Attendance Tracking"
      description="Real-time attendance tracking with biometric integration, shift management, and overtime calculation."
      estimatedCompletion="Q2 2026"
      features={[
        'Biometric Device Integration',
        'Check-in/Check-out Tracking',
        'Shift Management',
        'Overtime Calculation',
        'Late/Early Departure Tracking',
        'Attendance Reports',
        'Mobile Attendance',
        'Geolocation Tracking',
        'Attendance Regularization',
        'Half-day & Short Leave',
        'Work From Home Tracking',
        'Attendance Analytics'
      ]}
      relatedModules={[
        { name: 'HR', href: '/hr' },
        { name: 'Payroll', href: '/payroll' },
        { name: 'Leave Management', href: '/leave' }
      ]}
    />
  );
}

