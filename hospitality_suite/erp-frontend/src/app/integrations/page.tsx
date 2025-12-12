'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Workflow } from 'lucide-react';

export default function IntegrationsPage() {
  return (
    <ModuleComingSoon
      icon={Workflow}
      moduleName="Integrations"
      description="Connect with third-party services via REST API, webhooks, and pre-built integrations."
      estimatedCompletion="Q3 2026"
      features={[
        'REST API',
        'Webhook Configuration',
        'OAuth 2.0 Support',
        'API Key Management',
        'Payment Gateway Integration',
        'Email Service Integration',
        'SMS Gateway Integration',
        'Accounting Software Integration',
        'E-commerce Platform Integration',
        'Cloud Storage Integration',
        'Social Media Integration',
        'Custom API Endpoints'
      ]}
      relatedModules={[
        { name: 'Customize', href: '/customize' },
        { name: 'Email', href: '/email' },
        { name: 'Settings', href: '/settings' }
      ]}
    />
  );
}

