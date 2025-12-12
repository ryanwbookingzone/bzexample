'use client';

import { useState } from 'react';
import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Search, Plus, AlertTriangle, Package } from 'lucide-react';

const mockItems = [
  { id: '1', sku: 'INV-001', name: 'Bed Sheets (Queen)', category: 'Linens', quantity: 150, reorderPoint: 50, price: 45.00, status: 'in-stock' },
  { id: '2', sku: 'INV-002', name: 'Towels (Bath)', category: 'Linens', quantity: 25, reorderPoint: 75, price: 12.00, status: 'low-stock' },
  { id: '3', sku: 'INV-003', name: 'Shampoo Bottles', category: 'Toiletries', quantity: 5, reorderPoint: 100, price: 3.50, status: 'critical' },
  { id: '4', sku: 'INV-004', name: 'Coffee Pods', category: 'F&B', quantity: 500, reorderPoint: 200, price: 0.75, status: 'in-stock' },
];

export function ItemList() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = mockItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { key: 'sku', header: 'SKU', sortable: true },
    { key: 'name', header: 'Item Name', sortable: true },
    { key: 'category', header: 'Category' },
    { 
      key: 'quantity', 
      header: 'Quantity',
      render: (item: any) => (
        <div className="font-medium">{item.quantity} units</div>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (item: any) => (
        <Badge variant={
          item.status === 'critical' ? 'destructive' : 
          item.status === 'low-stock' ? 'default' : 'success'
        }>
          {item.status === 'critical' && <AlertTriangle className="h-3 w-3 mr-1" />}
          {item.status}
        </Badge>
      )
    },
    { 
      key: 'price', 
      header: 'Unit Price',
      render: (item: any) => `$${item.price.toFixed(2)}`
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">Adjust</Button>
          <Button size="sm" variant="outline">Reorder</Button>
        </div>
      )
    }
  ];

  const stats = [
    { label: 'Total Items', value: mockItems.length, icon: Package, color: 'blue' },
    { label: 'Low Stock', value: mockItems.filter(i => i.status === 'low-stock').length, icon: AlertTriangle, color: 'yellow' },
    { label: 'Critical', value: mockItems.filter(i => i.status === 'critical').length, icon: AlertTriangle, color: 'red' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <stat.icon className={`h-10 w-10 text-${stat.color}-500`} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <Table data={filteredItems} columns={columns} emptyMessage="No items found" />
      </div>
    </div>
  );
}

