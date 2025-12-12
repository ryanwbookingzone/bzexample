'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Target } from 'lucide-react';

export default function LeadsPage() {
  return (
    <ModuleComingSoon
      icon={Target}
      moduleName="Lead Management"
      description="Capture, qualify, and convert leads with automated workflows and lead scoring."
      estimatedCompletion="Q1 2026"
      features={[
        'Lead Capture Forms',
        'Lead Qualification',
        'Lead Scoring',
        'Lead Assignment Rules',
        'Lead Conversion to Opportunity',
        'Lead Source Tracking',
        'Automated Follow-ups',
        'Lead Nurturing Campaigns',
        'Lead Analytics',
        'Duplicate Detection',
        'Bulk Lead Import',
        'Lead Communication History'
      ]}
      relatedModules={[
        { name: 'CRM', href: '/crm' },
        { name: 'Selling', href: '/selling' },
        { name: 'Email', href: '/email' }
      ]}
    />
  );
}

