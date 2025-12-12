'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Wrench } from 'lucide-react';

export default function ManufacturingPage() {
  return (
    <ModuleComingSoon
      icon={Wrench}
      moduleName="Manufacturing"
      description="Complete manufacturing management with work orders, production planning, and shop floor control."
      estimatedCompletion="Q3 2026"
      features={[
        'Work Order Management',
        'Job Card Creation',
        'Shop Floor Tracking',
        'Production Planning',
        'Material Request',
        'Workstation Management',
        'Operation Routing',
        'Quality Inspection',
        'Subcontracting',
        'Scrap Management',
        'Production Analytics',
        'Downtime Tracking'
      ]}
      relatedModules={[
        { name: 'BOM', href: '/bom' },
        { name: 'Production Planning', href: '/production' },
        { name: 'Stock', href: '/stock' }
      ]}
    />
  );
}

