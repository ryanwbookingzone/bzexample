'use client';

import { TrendingUp, TrendingDown, DollarSign, Users, Calendar, Activity } from 'lucide-react';
import { Card, Badge } from '@/shared/components/ui';
import { ActivityFeed } from '@/shared/components/ui';

export default function AnalyticsPage() {
  const stats = [
    {
      label: 'Total Revenue',
      value: '$127,450',
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-green-600 bg-green-100',
    },
    {
      label: 'Total Bookings',
      value: '1,234',
      change: '+8.3%',
      trend: 'up' as const,
      icon: Calendar,
      color: 'text-blue-600 bg-blue-100',
    },
    {
      label: 'Active Customers',
      value: '3,456',
      change: '+15.2%',
      trend: 'up' as const,
      icon: Users,
      color: 'text-purple-600 bg-purple-100',
    },
    {
      label: 'Conversion Rate',
      value: '68.4%',
      change: '-2.1%',
      trend: 'down' as const,
      icon: Activity,
      color: 'text-orange-600 bg-orange-100',
    },
  ];

  const revenueData = [
    { month: 'Jan', value: 42500 },
    { month: 'Feb', value: 45200 },
    { month: 'Mar', value: 39800 },
  ];

  const topActivities = [
    { name: 'Bowling', bookings: 456, revenue: 34200, growth: 12.5 },
    { name: 'Arcade', bookings: 389, revenue: 23400, growth: 8.3 },
    { name: 'Axe Throwing', bookings: 234, revenue: 18700, growth: 15.2 },
    { name: 'Laser Tag', bookings: 155, revenue: 12100, growth: -2.4 },
  ];

  const recentBookings = [
    { time: '2m ago', customer: 'Alice Johnson', activity: 'Bowling', amount: 75 },
    { time: '5m ago', customer: 'Bob Smith', activity: 'Arcade', amount: 45 },
    { time: '8m ago', customer: 'Carol White', activity: 'Axe Throwing', amount: 85 },
    { time: '12m ago', customer: 'David Brown', activity: 'Laser Tag', amount: 60 },
    { time: '15m ago', customer: 'Eva Martinez', activity: 'Bowling', amount: 90 },
  ];

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600 mt-1">Real-time insights and performance metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex items-center gap-1">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h2>
          <div className="space-y-3">
            {revenueData.map((item, index) => {
              const maxValue = Math.max(...revenueData.map((d) => d.value));
              const percentage = (item.value / maxValue) * 100;
              return (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">{item.month}</span>
                    <span className="font-medium text-gray-900">
                      ${item.value.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Top Activities */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Activities</h2>
          <div className="space-y-4">
            {topActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900">{activity.name}</span>
                    <Badge
                      variant={activity.growth > 0 ? 'success' : 'danger'}
                      size="sm"
                    >
                      {activity.growth > 0 ? '+' : ''}
                      {activity.growth}%
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600">
                    {activity.bookings} bookings • ${activity.revenue.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Bookings */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Bookings</h2>
          <div className="space-y-3">
            {recentBookings.map((booking, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{booking.customer}</div>
                  <div className="text-sm text-gray-600">
                    {booking.activity} • {booking.time}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-green-600">${booking.amount}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Activity Feed */}
        <ActivityFeed maxItems={10} />
      </div>
    </div>
  );
}
