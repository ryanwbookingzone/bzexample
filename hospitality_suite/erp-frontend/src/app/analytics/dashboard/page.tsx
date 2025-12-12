'use client';

import { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Activity,
  Calendar,
  Clock,
  MapPin,
  Package,
  Target,
  Zap
} from 'lucide-react';

// Mock data - replace with API calls
const mockAnalytics = {
  overview: {
    totalRevenue: 1245678,
    revenueGrowth: 23.5,
    totalBookings: 3456,
    bookingsGrowth: 18.2,
    avgBookingValue: 145.50,
    avgBookingGrowth: 34.1,
    repeatRate: 58.3,
    repeatRateGrowth: 12.5,
  },
  revenueByService: [
    { service: 'Restaurant', revenue: 456123, margin: 37, growth: 15.2, color: 'bg-green-500' },
    { service: 'Bowling', revenue: 387456, margin: 55, growth: 28.4, color: 'bg-blue-500' },
    { service: 'Hotel', revenue: 245678, margin: 45, growth: 12.1, color: 'bg-purple-500' },
    { service: 'Arcade', revenue: 142234, margin: 60, growth: 45.3, color: 'bg-yellow-500' },
    { service: 'Laser Tag', revenue: 98234, margin: 58, growth: 38.7, color: 'bg-red-500' },
    { service: 'Cinema', revenue: 87123, margin: 42, growth: 8.9, color: 'bg-indigo-500' },
  ],
  crossSellMetrics: {
    singleActivity: 28,
    multiActivity: 72,
    avgActivitiesPerBooking: 2.1,
    upsellAcceptanceRate: 62,
    packageConversionRate: 45,
  },
  peakHours: [
    { hour: '10am', bookings: 12, revenue: 1840 },
    { hour: '11am', bookings: 23, revenue: 3345 },
    { hour: '12pm', bookings: 45, revenue: 6525 },
    { hour: '1pm', bookings: 52, revenue: 7560 },
    { hour: '2pm', bookings: 48, revenue: 6960 },
    { hour: '3pm', bookings: 38, revenue: 5510 },
    { hour: '4pm', bookings: 42, revenue: 6090 },
    { hour: '5pm', bookings: 56, revenue: 8120 },
    { hour: '6pm', bookings: 78, revenue: 11310 },
    { hour: '7pm', bookings: 92, revenue: 13340 },
    { hour: '8pm', bookings: 85, revenue: 12325 },
    { hour: '9pm', bookings: 67, revenue: 9715 },
  ],
  topCustomers: [
    { name: 'John Smith', visits: 23, spend: 4567, segment: 'VIP Champion' },
    { name: 'Sarah Johnson', visits: 18, spend: 3892, segment: 'VIP Champion' },
    { name: 'Mike Davis', visits: 15, spend: 3245, segment: 'Loyal Customer' },
    { name: 'Emily Brown', visits: 12, spend: 2890, segment: 'Big Spender' },
    { name: 'Chris Wilson', visits: 10, spend: 2456, segment: 'Regular' },
  ],
};

export default function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('month');
  const data = mockAnalytics;

  const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

  const formatPercent = (value: number) => `${value.toFixed(1)}%`;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Real-time insights and business intelligence</p>
        </div>
        <div className="flex gap-2">
          {['week', 'month', 'quarter', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium capitalize ${
                timeRange === range
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Revenue */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 text-green-600" />
            <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded">
              +{formatPercent(data.overview.revenueGrowth)}
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Total Revenue</h3>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(data.overview.totalRevenue)}</p>
        </div>

        {/* Total Bookings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 text-blue-600" />
            <span className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
              +{formatPercent(data.overview.bookingsGrowth)}
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Total Bookings</h3>
          <p className="text-3xl font-bold text-gray-900">{data.overview.totalBookings.toLocaleString()}</p>
        </div>

        {/* Avg Booking Value */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-purple-600" />
            <span className="text-sm font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded">
              +{formatPercent(data.overview.avgBookingGrowth)}
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Avg Booking Value</h3>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(data.overview.avgBookingValue)}</p>
        </div>

        {/* Repeat Rate */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-amber-600" />
            <span className="text-sm font-medium text-amber-600 bg-amber-100 px-2 py-1 rounded">
              +{formatPercent(data.overview.repeatRateGrowth)}
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Repeat Rate</h3>
          <p className="text-3xl font-bold text-gray-900">{formatPercent(data.overview.repeatRate)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue by Service */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Revenue by Service</h2>
          <div className="space-y-4">
            {data.revenueByService.map((service) => (
              <div key={service.service}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{service.service}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">{service.margin}% margin</span>
                    <span className="text-sm font-bold text-gray-900">{formatCurrency(service.revenue)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`${service.color} h-2 rounded-full transition-all`}
                      style={{ width: `${(service.revenue / data.revenueByService[0].revenue) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-green-600 font-medium">
                    +{formatPercent(service.growth)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Sell Metrics */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Cross-Sell Performance</h2>
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Single vs Multi-Activity</span>
                <span className="text-sm font-bold text-gray-900">
                  {data.crossSellMetrics.multiActivity}% multi
                </span>
              </div>
              <div className="flex gap-2 h-8 rounded-lg overflow-hidden">
                <div 
                  className="bg-gray-300"
                  style={{ width: `${data.crossSellMetrics.singleActivity}%` }}
                />
                <div 
                  className="bg-indigo-600"
                  style={{ width: `${data.crossSellMetrics.multiActivity}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-indigo-600 mb-1">Avg Activities/Booking</p>
                <p className="text-2xl font-bold text-indigo-900">
                  {data.crossSellMetrics.avgActivitiesPerBooking}
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-600 mb-1">Upsell Accept Rate</p>
                <p className="text-2xl font-bold text-green-900">
                  {data.crossSellMetrics.upsellAcceptanceRate}%
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg col-span-2">
                <p className="text-sm text-purple-600 mb-1">Package Conversion Rate</p>
                <p className="text-2xl font-bold text-purple-900">
                  {data.crossSellMetrics.packageConversionRate}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Peak Hours Heatmap */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Peak Hours Analysis</h2>
        <div className="grid grid-cols-12 gap-2">
          {data.peakHours.map((hour, index) => {
            const maxBookings = Math.max(...data.peakHours.map(h => h.bookings));
            const intensity = (hour.bookings / maxBookings) * 100;
            let bgColor = 'bg-gray-200';
            if (intensity > 80) bgColor = 'bg-red-500';
            else if (intensity > 60) bgColor = 'bg-orange-500';
            else if (intensity > 40) bgColor = 'bg-yellow-500';
            else if (intensity > 20) bgColor = 'bg-green-500';
            
            return (
              <div key={hour.hour} className="text-center">
                <div className={`${bgColor} rounded-lg p-4 mb-2 hover:scale-105 transition-transform cursor-pointer`}>
                  <p className="text-white font-bold text-lg">{hour.bookings}</p>
                </div>
                <p className="text-xs text-gray-600">{hour.hour}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span>High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Peak</span>
          </div>
        </div>
      </div>

      {/* Top Customers */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Top Customers</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Visits</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total Spend</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Segment</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.topCustomers.map((customer) => (
                <tr key={customer.name} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium text-gray-900">{customer.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{customer.visits}</td>
                  <td className="py-4 px-4 font-medium text-gray-900">{formatCurrency(customer.spend)}</td>
                  <td className="py-4 px-4">
                    <span className={`
                      px-3 py-1 rounded-full text-xs font-medium
                      ${customer.segment === 'VIP Champion' ? 'bg-purple-100 text-purple-800' : ''}
                      ${customer.segment === 'Loyal Customer' ? 'bg-blue-100 text-blue-800' : ''}
                      ${customer.segment === 'Big Spender' ? 'bg-green-100 text-green-800' : ''}
                      ${customer.segment === 'Regular' ? 'bg-gray-100 text-gray-800' : ''}
                    `}>
                      {customer.segment}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                      View Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

