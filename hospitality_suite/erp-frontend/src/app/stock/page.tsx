'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Package, Warehouse, TruckIcon, AlertTriangle, TrendingDown, TrendingUp,
  Plus, ArrowRight, BarChart3, RefreshCw
} from 'lucide-react';

export default function StockPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('current');

  const metrics = [
    {
      label: 'Total Items',
      value: '1,248',
      change: '+5.2%',
      trend: 'up',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Total Stock Value',
      value: '$847,230',
      change: '+12.3%',
      trend: 'up',
      icon: BarChart3,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Low Stock Items',
      value: '34',
      change: 'Needs attention',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      label: 'Out of Stock',
      value: '12',
      change: 'Critical',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const quickActions = [
    {
      title: 'Stock Entry',
      description: 'Record stock movement',
      href: '/stock/entries/new',
      icon: Package,
      color: 'bg-blue-500'
    },
    {
      title: 'Stock Transfer',
      description: 'Move between warehouses',
      href: '/stock/transfers/new',
      icon: TruckIcon,
      color: 'bg-purple-500'
    },
    {
      title: 'New Item',
      description: 'Add product to catalog',
      href: '/stock/items/new',
      icon: Package,
      color: 'bg-green-500'
    },
    {
      title: 'Stock Reconciliation',
      description: 'Physical count adjustment',
      href: '/stock/reconciliation/new',
      icon: RefreshCw,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Item Master',
      description: 'Product catalog & details',
      href: '/stock/items',
      icon: Package,
      count: '1,248 items'
    },
    {
      title: 'Warehouses',
      description: 'Storage locations',
      href: '/stock/warehouses',
      icon: Warehouse,
      count: '5 warehouses'
    },
    {
      title: 'Stock Entries',
      description: 'Receipts & deliveries',
      href: '/stock/entries',
      icon: TruckIcon,
      count: '156 entries'
    },
    {
      title: 'Stock Balance',
      description: 'Current inventory levels',
      href: '/stock/balance',
      icon: BarChart3,
      count: 'Real-time'
    },
    {
      title: 'Stock Transfers',
      description: 'Between warehouses',
      href: '/stock/transfers',
      icon: TruckIcon,
      count: '45 pending'
    },
    {
      title: 'Serial & Batch',
      description: 'Traceability tracking',
      href: '/stock/serial-batch',
      icon: Package,
      count: '340 batches'
    },
    {
      title: 'Stock Reconciliation',
      description: 'Physical count adjustments',
      href: '/stock/reconciliation',
      icon: RefreshCw,
      count: 'Monthly'
    },
    {
      title: 'Reports',
      description: 'Inventory analytics',
      href: '/stock/reports',
      icon: BarChart3,
      count: 'View reports'
    }
  ];

  const lowStockItems = [
    {
      id: 'item-001',
      code: 'ITM-001',
      name: 'Wireless Mouse',
      category: 'Electronics',
      currentStock: 15,
      reorderLevel: 50,
      warehouse: 'Main Warehouse',
      value: 750
    },
    {
      id: 'item-002',
      code: 'ITM-002',
      name: 'Office Chair',
      category: 'Furniture',
      currentStock: 8,
      reorderLevel: 20,
      warehouse: 'Main Warehouse',
      value: 2400
    },
    {
      id: 'item-003',
      code: 'ITM-003',
      name: 'Printer Paper A4',
      category: 'Office Supplies',
      currentStock: 120,
      reorderLevel: 200,
      warehouse: 'Supply Room',
      value: 600
    },
    {
      id: 'item-004',
      code: 'ITM-004',
      name: 'USB Cable',
      category: 'Electronics',
      currentStock: 25,
      reorderLevel: 100,
      warehouse: 'Main Warehouse',
      value: 125
    }
  ];

  const stockMovements = [
    {
      id: 'move-001',
      type: 'Receipt',
      item: 'Laptop Computer',
      qty: 25,
      warehouse: 'Main Warehouse',
      date: '2024-11-17',
      reference: 'PO-2024-156'
    },
    {
      id: 'move-002',
      type: 'Delivery',
      item: 'Office Desk',
      qty: -10,
      warehouse: 'Main Warehouse',
      date: '2024-11-17',
      reference: 'SO-2024-234'
    },
    {
      id: 'move-003',
      type: 'Transfer',
      item: 'Monitor 24"',
      qty: 15,
      warehouse: 'Store A → Store B',
      date: '2024-11-16',
      reference: 'ST-2024-089'
    },
    {
      id: 'move-004',
      type: 'Adjustment',
      item: 'Keyboard',
      qty: -3,
      warehouse: 'Main Warehouse',
      date: '2024-11-16',
      reference: 'ADJ-2024-012'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getMovementColor = (type: string) => {
    switch (type) {
      case 'Receipt':
        return 'bg-green-100 text-green-800';
      case 'Delivery':
        return 'bg-blue-100 text-blue-800';
      case 'Transfer':
        return 'bg-purple-100 text-purple-800';
      case 'Adjustment':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Stock & Inventory</h1>
            <p className="text-sm text-gray-600 mt-1">Manage inventory across all warehouses</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="current">Current Stock</option>
              <option value="today">Today's Movement</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
            </select>
            <Link
              href="/stock/entries/new"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Stock Entry
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`w-6 h-6 ${metric.color}`} />
                </div>
                {metric.change.includes('%') && (
                  <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
              <p className="text-sm text-gray-600">{metric.label}</p>
              {!metric.change.includes('%') && (
                <p className="text-xs text-gray-500 mt-1">{metric.change}</p>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    href={action.href}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <h2 className="text-lg font-semibold text-gray-800">Low Stock Items</h2>
                </div>
                <Link href="/stock/items?filter=low-stock" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {lowStockItems.map((item) => (
                  <div key={item.id} className="p-4 border border-orange-200 bg-orange-50 rounded-lg hover:border-orange-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Link href={`/stock/items/${item.id}`} className="font-medium text-gray-900 hover:text-blue-600">
                          {item.name}
                        </Link>
                        <p className="text-xs text-gray-600">{item.code} • {item.category}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{formatCurrency(item.value)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-orange-600 font-medium">{item.currentStock} units</span>
                        <span className="text-gray-500"> / Reorder at {item.reorderLevel}</span>
                      </div>
                      <span className="text-xs text-gray-600">{item.warehouse}</span>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${(item.currentStock / item.reorderLevel) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stock Modules */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Inventory Modules</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module, index) => (
                  <Link
                    key={index}
                    href={module.href}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <module.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{module.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                    <span className="text-xs text-gray-500">{module.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Recent Movements */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Recent Movements</h2>
                <Link href="/stock/entries" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {stockMovements.map((movement) => (
                  <div key={movement.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getMovementColor(movement.type)}`}>
                        {movement.type}
                      </span>
                      <span className={`font-semibold ${movement.qty > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {movement.qty > 0 ? '+' : ''}{movement.qty}
                      </span>
                    </div>
                    <Link href={`/stock/entries/${movement.id}`} className="font-medium text-gray-900 hover:text-blue-600 block mb-1">
                      {movement.item}
                    </Link>
                    <p className="text-sm text-gray-600 mb-1">{movement.warehouse}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{movement.date}</span>
                      <span>{movement.reference}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
