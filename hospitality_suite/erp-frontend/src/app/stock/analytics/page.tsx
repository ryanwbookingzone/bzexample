'use client';

import React from 'react';
import { TrendingDown, TrendingUp, Package, AlertTriangle, DollarSign, BarChart3 } from 'lucide-react';

export default function StockAnalyticsPage() {
  const stats = [
    {
      label: 'Total Inventory Value',
      value: '$1.2M',
      change: '+8.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Total Items',
      value: '2,456',
      change: '+12%',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Low Stock Items',
      value: '23',
      change: '-15%',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      label: 'Out of Stock',
      value: '8',
      change: '-25%',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      label: 'Fast Moving Items',
      value: '145',
      change: '+18%',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Inventory Turnover',
      value: '4.2x',
      change: '+0.3x',
      icon: BarChart3,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
  ];

  const topItems = [
    { name: 'Premium Linens Set', stock: 150, value: '$13,499', turnover: '12x/year' },
    { name: 'Room Furniture Set', stock: 85, value: '$106,250', turnover: '4x/year' },
    { name: 'Bath Towel Premium', stock: 25, value: '$625', turnover: '24x/year' },
    { name: 'Cleaning Supplies', stock: 120, value: '$5,400', turnover: '18x/year' },
    { name: 'Bedding Accessories', stock: 200, value: '$8,000', turnover: '15x/year' },
  ];

  const lowStockItems = [
    { name: 'Bath Towel Premium', current: 25, reorder: 50, shortage: 25 },
    { name: 'Cleaning Kit', current: 15, reorder: 30, shortage: 15 },
    { name: 'Room Amenities', current: 40, reorder: 100, shortage: 60 },
    { name: 'Soap Dispensers', current: 8, reorder: 25, shortage: 17 },
    { name: 'Air Fresheners', current: 12, reorder: 30, shortage: 18 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Stock Analytics</h1>
        <p className="text-gray-600 mt-1">Inventory performance and insights</p>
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
        {/* Top Items by Value */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Items by Value</h2>
          <div className="space-y-4">
            {topItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    {item.stock} units • {item.turnover}
                  </p>
                </div>
                <p className="font-bold text-purple-600">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Low Stock Alerts</h2>
          <div className="space-y-4">
            {lowStockItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    Current: {item.current} • Reorder: {item.reorder}
                  </p>
                </div>
                <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded">
                  -{item.shortage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Inventory Movement Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Stock Movement</h2>
        <div className="h-64 flex items-end justify-between gap-2">
          {[
            { in: 85, out: 65 },
            { in: 92, out: 72 },
            { in: 78, out: 68 },
            { in: 95, out: 80 },
            { in: 88, out: 75 },
            { in: 100, out: 85 },
            { in: 95, out: 90 },
            { in: 105, out: 88 },
            { in: 98, out: 95 },
            { in: 110, out: 92 },
            { in: 102, out: 98 },
            { in: 115, out: 100 },
          ].map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col gap-1">
                <div
                  className="w-full bg-green-600 rounded-t hover:bg-green-700 transition-colors cursor-pointer"
                  style={{ height: `${(data.in / 115) * 100}%`, minHeight: '20px' }}
                  title={`Stock In: ${data.in}`}
                />
                <div
                  className="w-full bg-red-600 rounded-t hover:bg-red-700 transition-colors cursor-pointer"
                  style={{ height: `${(data.out / 115) * 100}%`, minHeight: '20px' }}
                  title={`Stock Out: ${data.out}`}
                />
              </div>
              <p className="text-xs text-gray-600 mt-2">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-600 rounded" />
            <span className="text-sm text-gray-600">Stock In</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-600 rounded" />
            <span className="text-sm text-gray-600">Stock Out</span>
          </div>
        </div>
      </div>
    </div>
  );
}
