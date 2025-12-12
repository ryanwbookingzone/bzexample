'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Palette } from 'lucide-react';

export default function CustomizePage() {
  return (
    <ModuleComingSoon
      icon={Palette}
      moduleName="Customize"
      description="Tailor the system to your needs with custom fields, forms, scripts, and workflows."
      estimatedCompletion="Q3 2026"
      features={[
        'Custom Fields',
        'Form Customization',
        'Custom Scripts',
        'Workflow Builder',
        'Document Status Rules',
        'Field Permissions',
        'DocType Configuration',
        'Custom Translations',
        'Print Format Designer',
        'Custom Reports',
        'API Customization',
        'Module Customization'
      ]}
      relatedModules={[
        { name: 'Integrations', href: '/integrations' },
        { name: 'Print Designer', href: '/print-designer' },
        { name: 'Settings', href: '/settings' }
      ]}
    />
  );
}

