'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp, Users, FileText, Package, TruckIcon, DollarSign,
  Plus, ArrowRight, ArrowUpRight, ShoppingCart
} from 'lucide-react';

export default function SellingPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');

  const metrics = [
    {
      label: 'Total Sales',
      value: '$245,680',
      change: '+18.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Active Customers',
      value: '1,248',
      change: '+5.4%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Pending Orders',
      value: '32',
      change: '-12.3%',
      trend: 'down',
      icon: ShoppingCart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Avg Order Value',
      value: '$1,245',
      change: '+8.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const quickActions = [
    {
      title: 'New Quotation',
      description: 'Create a sales quotation',
      href: '/selling/quotations/new',
      icon: FileText,
      color: 'bg-blue-500'
    },
    {
      title: 'New Sales Order',
      description: 'Create a confirmed order',
      href: '/selling/sales-orders/new',
      icon: ShoppingCart,
      color: 'bg-green-500'
    },
    {
      title: 'New Invoice',
      description: 'Generate a sales invoice',
      href: '/selling/invoices/new',
      icon: FileText,
      color: 'bg-purple-500'
    },
    {
      title: 'New Customer',
      description: 'Add a new customer',
      href: '/selling/customers/new',
      icon: Users,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Customers',
      description: 'Manage customer database',
      href: '/selling/customers',
      icon: Users,
      count: '1,248 customers'
    },
    {
      title: 'Quotations',
      description: 'Sales quotes and estimates',
      href: '/selling/quotations',
      icon: FileText,
      count: '45 active quotes'
    },
    {
      title: 'Sales Orders',
      description: 'Confirmed customer orders',
      href: '/selling/sales-orders',
      icon: ShoppingCart,
      count: '32 pending'
    },
    {
      title: 'Sales Invoices',
      description: 'Customer billing documents',
      href: '/selling/invoices',
      icon: FileText,
      count: '156 this month'
    },
    {
      title: 'Delivery Notes',
      description: 'Shipment documentation',
      href: '/selling/delivery-notes',
      icon: TruckIcon,
      count: '89 delivered'
    },
    {
      title: 'Products & Services',
      description: 'Items catalog for sales',
      href: '/selling/products',
      icon: Package,
      count: '342 products'
    },
    {
      title: 'Price Lists',
      description: 'Pricing strategies',
      href: '/selling/price-lists',
      icon: DollarSign,
      count: '5 price lists'
    },
    {
      title: 'Sales Analytics',
      description: 'Reports and insights',
      href: '/selling/analytics',
      icon: TrendingUp,
      count: 'View reports'
    }
  ];

  const recentOrders = [
    {
      id: 'SO-2024-156',
      customer: 'Acme Corporation',
      date: '2024-11-17',
      amount: 15420,
      status: 'Confirmed'
    },
    {
      id: 'SO-2024-155',
      customer: 'TechStart Inc',
      date: '2024-11-16',
      amount: 8950,
      status: 'Processing'
    },
    {
      id: 'SO-2024-154',
      customer: 'Global Trading Co',
      date: '2024-11-15',
      amount: 23450,
      status: 'Shipped'
    },
    {
      id: 'SO-2024-153',
      customer: 'Metro Solutions',
      date: '2024-11-14',
      amount: 12300,
      status: 'Delivered'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Shipped':
        return 'bg-purple-100 text-purple-800';
      case 'Delivered':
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
            <h1 className="text-2xl font-semibold text-gray-800">Selling & Sales</h1>
            <p className="text-sm text-gray-600 mt-1">Manage sales operations and customer orders</p>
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
              href="/selling/sales-orders/new"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Order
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
                <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
              <p className="text-sm text-gray-600">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Quick Actions & Modules */}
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

            {/* Modules Grid */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Sales Modules</h2>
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

          {/* Right Column - Recent Orders */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Recent Orders</h2>
                <Link href="/selling/sales-orders" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {recentOrders.map((order, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <Link href={`/selling/sales-orders/${order.id}`} className="font-medium text-blue-600 hover:text-blue-800">
                        {order.id}
                      </Link>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{order.customer}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{order.date}</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(order.amount)}</span>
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
