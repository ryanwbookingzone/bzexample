'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Mail } from 'lucide-react';

export default function EmailPage() {
  return (
    <ModuleComingSoon
      icon={Mail}
      moduleName="Email Management"
      description="Send, receive, and track emails with templates, campaigns, and inbox integration."
      estimatedCompletion="Q2 2026"
      features={[
        'Email Account Configuration',
        'Email Templates',
        'Automated Email Sending',
        'Email Campaigns',
        'Inbox Management',
        'Email Tracking',
        'Email to Document Conversion',
        'Bulk Email Sending',
        'Email Scheduling',
        'Unsubscribe Management',
        'Email Analytics',
        'SMTP Configuration'
      ]}
      relatedModules={[
        { name: 'CRM', href: '/crm' },
        { name: 'Leads', href: '/leads' },
        { name: 'Support', href: '/support' }
      ]}
    />
  );
}

