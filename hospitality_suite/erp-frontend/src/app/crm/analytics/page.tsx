'use client';

import React from 'react';
import { TrendingUp, Users, DollarSign, Target, Award, Activity } from 'lucide-react';

export default function CRMAnalyticsPage() {
  const stats = [
    {
      label: 'Total Pipeline Value',
      value: '$8.5M',
      change: '+22.5%',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Active Opportunities',
      value: '145',
      change: '+18%',
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Win Rate',
      value: '68%',
      change: '+5%',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Total Leads',
      value: '2,456',
      change: '+15%',
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      label: 'Avg Deal Size',
      value: '$58.6K',
      change: '+8%',
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
    {
      label: 'Sales Cycle (Days)',
      value: '45',
      change: '-12%',
      icon: Activity,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100',
    },
  ];

  const topReps = [
    { name: 'John Smith', deals: 45, value: '$2.8M', winRate: '72%' },
    { name: 'Sarah Johnson', deals: 38, value: '$2.4M', winRate: '68%' },
    { name: 'Michael Brown', deals: 32, value: '$1.9M', winRate: '65%' },
    { name: 'Emily Davis', deals: 28, value: '$1.6M', winRate: '70%' },
    { name: 'David Wilson', deals: 24, value: '$1.4M', winRate: '63%' },
  ];

  const pipelineByStage = [
    { stage: 'Prospecting', count: 45, value: '$1.2M' },
    { stage: 'Qualification', count: 38, value: '$1.8M' },
    { stage: 'Proposal', count: 28, value: '$2.1M' },
    { stage: 'Negotiation', count: 22, value: '$1.9M' },
    { stage: 'Closing', count: 12, value: '$1.5M' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">CRM Analytics</h1>
        <p className="text-gray-600 mt-1">Sales performance and pipeline insights</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change} vs last quarter</p>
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
        {/* Top Sales Reps */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Sales Representatives</h2>
          <div className="space-y-4">
            {topReps.map((rep, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{rep.name}</p>
                  <p className="text-sm text-gray-600">
                    {rep.deals} deals • Win rate: {rep.winRate}
                  </p>
                </div>
                <p className="font-bold text-purple-600">{rep.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline by Stage */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pipeline by Stage</h2>
          <div className="space-y-4">
            {pipelineByStage.map((stage, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{stage.stage}</p>
                  <p className="text-sm text-gray-600">{stage.count} opportunities</p>
                </div>
                <p className="font-bold text-purple-600">{stage.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Sales Trend</h2>
        <div className="h-64 flex items-end justify-between gap-2">
          {[72, 78, 85, 82, 90, 95, 88, 98, 105, 100, 110, 115].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-purple-600 rounded-t hover:bg-purple-700 transition-colors cursor-pointer"
                style={{ height: `${(height / 115) * 100}%` }}
                title={`$${height * 50}K`}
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
