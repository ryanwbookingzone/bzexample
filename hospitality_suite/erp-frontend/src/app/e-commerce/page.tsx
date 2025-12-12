'use client';

import ModuleComingSoon from '@/components/shared/ModuleComingSoon';
import { ShoppingCart } from 'lucide-react';

export default function ECommercePage() {
  return (
    <ModuleComingSoon
      icon={ShoppingCart}
      moduleName="E-Commerce"
      description="Complete online store solution with shopping cart, payment gateway, and order management."
      estimatedCompletion="Q3 2026"
      features={[
        'Product Catalog Management',
        'Shopping Cart',
        'Payment Gateway Integration',
        'Order Management',
        'Customer Accounts',
        'Product Reviews & Ratings',
        'Discount & Coupon Management',
        'Shipping Integration',
        'Inventory Sync',
        'Order Tracking',
        'Abandoned Cart Recovery',
        'E-Commerce Analytics'
      ]}
      relatedModules={[
        { name: 'Website', href: '/website' },
        { name: 'Stock', href: '/stock' },
        { name: 'Selling', href: '/selling' }
      ]}
    />
  );
}

