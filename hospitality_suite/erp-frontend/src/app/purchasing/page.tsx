'use client';

import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { useState } from 'react';
import { Search, Plus, ShoppingCart, TrendingUp, DollarSign } from 'lucide-react';

const mockPOs = [
  { id: '1', poNumber: 'PO-001', vendor: 'Linen Supply Co', items: 5, total: 2500, date: '2025-11-10', status: 'approved' },
  { id: '2', poNumber: 'PO-002', vendor: 'Food Distributors Inc', items: 12, total: 8500, date: '2025-11-14', status: 'pending' },
  { id: '3', poNumber: 'PO-003', vendor: 'Cleaning Supplies LLC', items: 8, total: 1200, date: '2025-11-15', status: 'approved' },
  { id: '4', poNumber: 'PO-004', vendor: 'Tech Equipment Co', items: 3, total: 4500, date: '2025-11-16', status: 'received' },
];

export default function PurchasingPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPOs = mockPOs.filter(po =>
    po.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    po.poNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    { key: 'poNumber', header: 'PO #', sortable: true },
    { key: 'vendor', header: 'Vendor', sortable: true },
    { key: 'date', header: 'Date', sortable: true },
    { 
      key: 'items', 
      header: 'Items',
      render: (po: any) => <div className="text-center">{po.items}</div>
    },
    { 
      key: 'total', 
      header: 'Total',
      render: (po: any) => (
        <div className="font-bold">${po.total.toLocaleString()}</div>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (po: any) => (
        <Badge variant={
          po.status === 'received' ? 'success' : 
          po.status === 'approved' ? 'default' : 'secondary'
        }>
          {po.status}
        </Badge>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">View</Button>
          <Button size="sm" variant="outline">Receive</Button>
        </div>
      )
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Purchasing</h1>
        <p className="text-gray-600 mt-1">Manage purchase orders and vendor relationships</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Open POs', value: mockPOs.filter(po => po.status === 'approved').length, icon: ShoppingCart, color: 'blue' },
          { label: 'Pending Approval', value: mockPOs.filter(po => po.status === 'pending').length, icon: TrendingUp, color: 'yellow' },
          { label: 'Total Spend', value: `$${mockPOs.reduce((sum, po) => sum + po.total, 0).toLocaleString()}`, icon: DollarSign, color: 'green' },
        ].map((stat) => (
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

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search purchase orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}/>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New PO
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        <Table data={filteredPOs} columns={columns} emptyMessage="No purchase orders found" />
      </div>
    </div>
  );
}

