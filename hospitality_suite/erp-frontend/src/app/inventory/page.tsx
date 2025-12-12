'use client';

import { ItemList } from '@/modules/inventory/components/item-list';

export default function InventoryPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
        <p className="text-gray-600 mt-1">Track stock levels and manage reorders</p>
      </div>
      <ItemList />
    </div>
  );
}

