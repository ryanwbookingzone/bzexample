'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Printer } from 'lucide-react';

export default function PrintDesignerPage() {
  return (
    <ModuleComingSoon
      icon={Printer}
      moduleName="Print Designer"
      description="Design custom print formats for invoices, reports, and documents with drag-and-drop editor."
      estimatedCompletion="Q3 2026"
      features={[
        'Drag & Drop Designer',
        'Custom Print Templates',
        'Letterhead Management',
        'Invoice Templates',
        'Receipt Templates',
        'Report Templates',
        'Multi-language Printing',
        'Conditional Formatting',
        'Logo & Branding',
        'PDF Generation',
        'Email Print Formats',
        'Template Library'
      ]}
      relatedModules={[
        { name: 'Customize', href: '/customize' },
        { name: 'Selling', href: '/selling' },
        { name: 'Buying', href: '/buying' }
      ]}
    />
  );
}

