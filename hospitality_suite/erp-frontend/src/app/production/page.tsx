'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { Repeat } from 'lucide-react';

export default function ProductionPage() {
  return (
    <ModuleComingSoon
      icon={Repeat}
      moduleName="Production Planning"
      description="Optimize production schedules with MRP, capacity planning, and demand forecasting."
      estimatedCompletion="Q3 2026"
      features={[
        'Material Requirements Planning (MRP)',
        'Production Plan Creation',
        'Capacity Planning',
        'Demand Forecasting',
        'Sales Order to Production',
        'Work Order Scheduling',
        'Resource Allocation',
        'Production Dashboard',
        'Planned vs Actual Analysis',
        'Bottleneck Identification',
        'Production Calendar',
        'Batch Production Planning'
      ]}
      relatedModules={[
        { name: 'Manufacturing', href: '/manufacturing' },
        { name: 'BOM', href: '/bom' },
        { name: 'Stock', href: '/stock' }
      ]}
    />
  );
}

