'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Boxes } from 'lucide-react';

export default function BOMPage() {
  return (
    <ModuleComingSoon
      icon={Boxes}
      moduleName="Bill of Materials"
      description="Define and manage product structures with multi-level BOMs, operations, and cost calculations."
      estimatedCompletion="Q3 2026"
      features={[
        'Multi-level BOM Creation',
        'BOM Versioning',
        'Component Management',
        'Operation Routing',
        'BOM Costing',
        'BOM Comparison',
        'Alternate Items',
        'BOM Templates',
        'Exploded BOM View',
        'Where Used Report',
        'BOM Update Tool',
        'Engineering Change Management'
      ]}
      relatedModules={[
        { name: 'Manufacturing', href: '/manufacturing' },
        { name: 'Stock', href: '/stock' },
        { name: 'Buying', href: '/buying' }
      ]}
    />
  );
}

