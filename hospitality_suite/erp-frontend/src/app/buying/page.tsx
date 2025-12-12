'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag, Users, FileText, TruckIcon, DollarSign, Package,
  Plus, ArrowRight, TrendingDown, AlertTriangle
} from 'lucide-react';

export default function BuyingPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');

  const metrics = [
    {
      label: 'Total Purchases',
      value: '$345,680',
      change: '+8.7%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Active Suppliers',
      value: '142',
      change: '+5 this month',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Pending Orders',
      value: '28',
      change: 'Awaiting delivery',
      icon: ShoppingBag,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Cost Savings',
      value: '$42,150',
      change: '+12.3% vs target',
      icon: TrendingDown,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const quickActions = [
    {
      title: 'Request for Quotation',
      description: 'Send RFQ to suppliers',
      href: '/buying/rfq/new',
      icon: FileText,
      color: 'bg-blue-500'
    },
    {
      title: 'Purchase Order',
      description: 'Create a new PO',
      href: '/buying/purchase-orders/new',
      icon: ShoppingBag,
      color: 'bg-green-500'
    },
    {
      title: 'Add Supplier',
      description: 'New supplier onboarding',
      href: '/buying/suppliers/new',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Goods Receipt',
      description: 'Record incoming delivery',
      href: '/buying/receipts/new',
      icon: TruckIcon,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Suppliers',
      description: 'Vendor database',
      href: '/buying/suppliers',
      icon: Users,
      count: '142 suppliers'
    },
    {
      title: 'Request for Quotation',
      description: 'Supplier quotes',
      href: '/buying/rfq',
      icon: FileText,
      count: '18 active'
    },
    {
      title: 'Purchase Orders',
      description: 'Confirmed orders',
      href: '/buying/purchase-orders',
      icon: ShoppingBag,
      count: '28 pending'
    },
    {
      title: 'Goods Receipts',
      description: 'Incoming deliveries',
      href: '/buying/receipts',
      icon: TruckIcon,
      count: '45 received'
    },
    {
      title: 'Purchase Invoices',
      description: 'Supplier bills',
      href: '/buying/invoices',
      icon: FileText,
      count: '67 this month'
    },
    {
      title: 'Price Lists',
      description: 'Supplier pricing',
      href: '/buying/price-lists',
      icon: DollarSign,
      count: '8 catalogs'
    },
    {
      title: 'Purchase Analytics',
      description: 'Spend analysis',
      href: '/buying/analytics',
      icon: TrendingDown,
      count: 'View reports'
    },
    {
      title: 'Supplier Performance',
      description: 'Quality & delivery',
      href: '/buying/supplier-performance',
      icon: Package,
      count: 'Track KPIs'
    }
  ];

  const pendingOrders = [
    {
      id: 'PO-2024-156',
      supplier: 'ABC Supplies Inc',
      date: '2024-11-12',
      amount: 15420,
      status: 'Pending Delivery',
      dueDate: '2024-11-20'
    },
    {
      id: 'PO-2024-155',
      supplier: 'Tech Components Ltd',
      date: '2024-11-10',
      amount: 8950,
      status: 'Partially Received',
      dueDate: '2024-11-18'
    },
    {
      id: 'PO-2024-154',
      supplier: 'Office Mart',
      date: '2024-11-08',
      amount: 4230,
      status: 'Pending Delivery',
      dueDate: '2024-11-22'
    },
    {
      id: 'PO-2024-153',
      supplier: 'Global Trading Co',
      date: '2024-11-05',
      amount: 23450,
      status: 'Delayed',
      dueDate: '2024-11-15'
    }
  ];

  const topSuppliers = [
    { name: 'ABC Supplies Inc', spend: 145000, orders: 45, rating: 4.8 },
    { name: 'Tech Components Ltd', spend: 98000, orders: 32, rating: 4.6 },
    { name: 'Office Mart', spend: 67000, orders: 78, rating: 4.9 },
    { name: 'Global Trading Co', spend: 56000, orders: 24, rating: 4.5 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending Delivery':
        return 'bg-blue-100 text-blue-800';
      case 'Partially Received':
        return 'bg-yellow-100 text-yellow-800';
      case 'Delayed':
        return 'bg-red-100 text-red-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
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
            <h1 className="text-2xl font-semibold text-gray-800">Buying & Purchasing</h1>
            <p className="text-sm text-gray-600 mt-1">Manage supplier orders and procurement</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="today">Today</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
              <option value="this-quarter">This Quarter</option>
              <option value="this-year">This Year</option>
            </select>
            <Link
              href="/buying/purchase-orders/new"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New PO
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
                  <span className="text-sm font-medium text-green-600">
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

            {/* Top Suppliers */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Top Suppliers</h2>
                <Link href="/buying/suppliers" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {topSuppliers.map((supplier, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <Link href={`/buying/suppliers/${index}`} className="font-semibold text-gray-900 hover:text-blue-600">
                        {supplier.name}
                      </Link>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm font-medium text-gray-700">{supplier.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-gray-600">Spend: </span>
                        <span className="font-semibold text-gray-900">{formatCurrency(supplier.spend)}</span>
                      </div>
                      <span className="text-gray-600">{supplier.orders} orders</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Buying Modules */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Purchasing Modules</h2>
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

          {/* Right Column */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Pending Orders</h2>
                <Link href="/buying/purchase-orders" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {pendingOrders.map((order, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <Link href={`/buying/purchase-orders/${order.id}`} className="font-medium text-blue-600 hover:text-blue-800">
                        {order.id}
                      </Link>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{order.supplier}</p>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-500">Order: {order.date}</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(order.amount)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      {order.status === 'Delayed' && (
                        <AlertTriangle className="w-3 h-3 text-red-600" />
                      )}
                      <span className={order.status === 'Delayed' ? 'text-red-600' : ''}>
                        Due: {order.dueDate}
                      </span>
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
