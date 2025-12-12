'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, Calendar, Activity } from 'lucide-react';

interface DashboardMetrics {
  total_bookings: number;
  total_guests: number;
  total_revenue: number;
  confirmed_revenue: number;
  avg_booking_value: number;
  revenue_change_pct: number;
  bookings_change_pct: number;
}

interface DashboardData {
  metrics: DashboardMetrics;
  breakdown: {
    by_status: any[];
    by_hour: any[];
  };
  top_products: any[];
  resource_utilization: any[];
  upcoming_bookings: any[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchDashboardData();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, [selectedDate]);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch(`/api/analytics/dashboard?date=${selectedDate}`);
      const result = await response.json();
      if (result.success) {
        setData(result);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-600 font-medium">Failed to load dashboard data</p>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600">
              Real-time business metrics and insights
            </p>
          </div>
          <div>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Revenue */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <DollarSign className="text-green-600" size={24} />
            </div>
            <div className={`flex items-center gap-1 text-sm font-bold ${
              data.metrics.revenue_change_pct >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {data.metrics.revenue_change_pct >= 0 ? (
                <TrendingUp size={16} />
              ) : (
                <TrendingDown size={16} />
              )}
              {Math.abs(data.metrics.revenue_change_pct)}%
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Total Revenue</p>
            <p className="text-3xl font-bold text-gray-900">
              {formatCurrency(data.metrics.total_revenue)}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              vs yesterday
            </p>
          </div>
        </div>

        {/* Total Bookings */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <Calendar className="text-blue-600" size={24} />
            </div>
            <div className={`flex items-center gap-1 text-sm font-bold ${
              data.metrics.bookings_change_pct >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {data.metrics.bookings_change_pct >= 0 ? (
                <TrendingUp size={16} />
              ) : (
                <TrendingDown size={16} />
              )}
              {Math.abs(data.metrics.bookings_change_pct)}%
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Total Bookings</p>
            <p className="text-3xl font-bold text-gray-900">
              {data.metrics.total_bookings || 0}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              reservations today
            </p>
          </div>
        </div>

        {/* Total Guests */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-xl">
              <Users className="text-orange-600" size={24} />
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Total Guests</p>
            <p className="text-3xl font-bold text-gray-900">
              {data.metrics.total_guests || 0}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              people today
            </p>
          </div>
        </div>

        {/* Average Booking Value */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-pink-100 rounded-xl">
              <Activity className="text-pink-600" size={24} />
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Avg Booking Value</p>
            <p className="text-3xl font-bold text-gray-900">
              {formatCurrency(data.metrics.avg_booking_value)}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              per reservation
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Top Products Today
          </h3>
          <div className="space-y-3">
            {data.top_products.slice(0, 5).map((product: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors">
                <div>
                  <p className="font-bold text-gray-900">{product.product_name}</p>
                  <p className="text-sm text-gray-500">{product.order_count} orders</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-purple-600">
                    {formatCurrency(product.total_revenue)}
                  </p>
                </div>
              </div>
            ))}
            {data.top_products.length === 0 && (
              <p className="text-center text-gray-400 py-8">No products sold today</p>
            )}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Upcoming Bookings (Next 4 Hours)
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {data.upcoming_bookings.map((booking: any) => (
              <div key={booking.id} className="p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-bold text-gray-900">
                    {booking.guest_name || `${booking.first_name} ${booking.last_name}`}
                  </p>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                    {booking.start_time}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {booking.guest_count} guests • {formatCurrency(booking.total_amount)}
                </p>
                {booking.products && (
                  <p className="text-xs text-gray-400 mt-1">{booking.products}</p>
                )}
              </div>
            ))}
            {data.upcoming_bookings.length === 0 && (
              <p className="text-center text-gray-400 py-8">No upcoming bookings</p>
            )}
          </div>
        </div>
      </div>

      {/* Resource Utilization */}
      {data.resource_utilization.length > 0 && (
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg border-2 border-green-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Resource Utilization
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.resource_utilization.map((resource: any, index: number) => (
              <div key={index} className="p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl">
                <p className="text-sm font-bold text-gray-700 uppercase mb-2">
                  {resource.resource_type}s
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-gray-900">
                    {resource.utilization_pct}%
                  </p>
                  <p className="text-sm text-gray-600">
                    {resource.resources_in_use}/{resource.total_resources} in use
                  </p>
                </div>
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${resource.utilization_pct}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Auto-refresh indicator */}
      <div className="fixed bottom-6 right-6 bg-white rounded-full px-4 py-2 shadow-lg border-2 border-purple-100">
        <p className="text-xs text-gray-600 flex items-center gap-2">
          <span className="animate-pulse w-2 h-2 bg-green-500 rounded-full"></span>
          Auto-refreshing every 30s
        </p>
      </div>
    </div>
  );
}




