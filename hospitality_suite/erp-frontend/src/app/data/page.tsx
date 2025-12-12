'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Database } from 'lucide-react';

export default function DataPage() {
  return (
    <ModuleComingSoon
      icon={Database}
      moduleName="Data Import/Export"
      description="Bulk import and export data with Excel, CSV support, and data migration tools."
      estimatedCompletion="Q2 2026"
      features={[
        'Excel/CSV Import',
        'Bulk Data Upload',
        'Data Export',
        'Import Templates',
        'Data Validation',
        'Error Reporting',
        'Data Mapping',
        'Scheduled Exports',
        'Data Migration Tools',
        'Backup & Restore',
        'Import History',
        'Data Cleanup Tools'
      ]}
      relatedModules={[
        { name: 'Settings', href: '/settings' },
        { name: 'Setup', href: '/setup' },
        { name: 'Reports', href: '/reports' }
      ]}
    />
  );
}

