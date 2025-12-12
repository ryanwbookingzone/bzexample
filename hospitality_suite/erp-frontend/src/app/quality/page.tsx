'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Award } from 'lucide-react';

export default function QualityPage() {
  return (
    <ModuleComingSoon
      icon={Award}
      moduleName="Quality Management"
      description="Ensure product quality with inspection templates, goals, feedback, and compliance tracking."
      estimatedCompletion="Q3 2026"
      features={[
        'Quality Inspection Templates',
        'Inspection Recording',
        'Quality Goals & KPIs',
        'Quality Feedback',
        'Non-Conformance Reports',
        'Corrective Actions (CAPA)',
        'Quality Procedures',
        'Quality Reviews',
        'Acceptance Criteria',
        'Quality Certificates',
        'Compliance Tracking',
        'Quality Analytics'
      ]}
      relatedModules={[
        { name: 'Manufacturing', href: '/manufacturing' },
        { name: 'Stock', href: '/stock' },
        { name: 'Buying', href: '/buying' }
      ]}
    />
  );
}

