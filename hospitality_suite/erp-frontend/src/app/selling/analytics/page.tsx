'use client';

import React from 'react';
import { TrendingUp, DollarSign, ShoppingCart, Users, Package, Target } from 'lucide-react';

export default function SalesAnalyticsPage() {
  const stats = [
    {
      label: 'Total Revenue',
      value: '$2.4M',
      change: '+18.2%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Total Orders',
      value: '1,847',
      change: '+12.5%',
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Active Customers',
      value: '456',
      change: '+8.3%',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Avg Order Value',
      value: '$1,299',
      change: '+5.7%',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      label: 'Products Sold',
      value: '12,456',
      change: '+14.1%',
      icon: Package,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
    {
      label: 'Conversion Rate',
      value: '3.2%',
      change: '+0.5%',
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
  ];

  const topProducts = [
    { name: 'Premium Suite Package', sales: 450, revenue: '$675K' },
    { name: 'Deluxe Room Package', sales: 380, revenue: '$456K' },
    { name: 'Conference Room Setup', sales: 290, revenue: '$348K' },
    { name: 'Catering Services', sales: 260, revenue: '$312K' },
    { name: 'Event Management', sales: 210, revenue: '$273K' },
  ];

  const topCustomers = [
    { name: 'Marriott International', orders: 45, revenue: '$850K' },
    { name: 'Hilton Hotels', orders: 38, revenue: '$720K' },
    { name: 'Hyatt Corporation', orders: 32, revenue: '$650K' },
    { name: 'IHG Hotels', orders: 28, revenue: '$580K' },
    { name: 'Wyndham Hotels', orders: 24, revenue: '$490K' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Sales Analytics</h1>
        <p className="text-gray-600 mt-1">Comprehensive sales performance and trends</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change} vs last month</p>
              </div>
              <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Top Products */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Selling Products</h2>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.sales} units sold</p>
                </div>
                <p className="font-bold text-purple-600">{product.revenue}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Customers */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Customers</h2>
          <div className="space-y-4">
            {topCustomers.map((customer, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-600">{customer.orders} orders</p>
                </div>
                <p className="font-bold text-purple-600">{customer.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Revenue Trend</h2>
        <div className="h-64 flex items-end justify-between gap-2">
          {[65, 72, 68, 80, 75, 85, 90, 88, 95, 92, 98, 100].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-purple-600 rounded-t hover:bg-purple-700 transition-colors cursor-pointer"
                style={{ height: `${height}%` }}
              />
              <p className="text-xs text-gray-600 mt-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
