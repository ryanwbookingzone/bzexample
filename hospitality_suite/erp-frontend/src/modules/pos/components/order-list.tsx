'use client';

import { useState } from 'react';
import { usePOSOrders } from '../hooks/use-orders';
import { Table } from '@/shared/components/ui/table';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { formatCurrency, formatDate } from '@/shared/lib/utils';
import { Search, Plus, Receipt, CreditCard, Utensils } from 'lucide-react';

export function OrderList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { orders, isLoading } = usePOSOrders();

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (order.customerName && order.customerName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    { key: 'orderNumber', header: 'Order #', sortable: true },
    { 
      key: 'customerName', 
      header: 'Customer', 
      sortable: true,
      render: (order: any) => (
        <div>
          <div className="font-medium">{order.customerName || 'Walk-in'}</div>
          <div className="text-sm text-gray-500">{order.tableNumber || order.location}</div>
        </div>
      )
    },
    { 
      key: 'orderTime', 
      header: 'Time',
      render: (order: any) => (
        <div className="text-sm">{new Date(order.orderTime).toLocaleTimeString()}</div>
      )
    },
    { 
      key: 'items', 
      header: 'Items',
      render: (order: any) => (
        <div className="text-center font-medium">{order.itemCount}</div>
      )
    },
    { 
      key: 'total', 
      header: 'Total',
      render: (order: any) => (
        <div className="text-right font-bold">
          {formatCurrency(order.total)}
        </div>
      )
    },
    { 
      key: 'status', 
      header: 'Status',
      render: (order: any) => (
        <Badge variant={
          order.status === 'pending' ? 'default' : 
          order.status === 'preparing' ? 'default' :
          order.status === 'ready' ? 'success' : 'secondary'
        }>
          {order.status}
        </Badge>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (order: any) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Receipt className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <CreditCard className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  const stats = [
    { label: 'Open Orders', value: orders.filter(o => o.status !== 'completed').length, icon: Utensils, color: 'blue' },
    { label: "Today's Sales", value: formatCurrency(orders.reduce((sum, o) => sum + o.total, 0)), icon: CreditCard, color: 'green' },
    { label: 'Avg Order', value: formatCurrency(orders.reduce((sum, o) => sum + o.total, 0) / orders.length), icon: Receipt, color: 'purple' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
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

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by order # or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={<Search className="h-4 w-4" />}
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="completed">Completed</option>
          </select>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Order
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow">
        <Table
          data={filteredOrders}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No orders found"
        />
      </div>
    </div>
  );
}

