"use client";

import { 
  Users, 
  Bed, 
  DollarSign, 
  TrendingUp,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock,
  Globe
} from "lucide-react";
import { useBookings, useTodayBookings, useUpcomingBookings, usePendingBookings } from '@/lib/hooks';
import { Skeleton } from '@/shared/components/ui/skeleton';

// Using inline card component instead of importing
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-lg shadow-sm border border-gray-200 ${className}`}>
    {children}
  </div>
);

export default function Dashboard() {
  // Fetch real data from API
  const { bookings, isLoading, isError } = useBookings();
  const { bookings: todayBookings } = useTodayBookings();
  const { bookings: upcomingBookings } = useUpcomingBookings(5);
  const { bookings: pendingBookings } = usePendingBookings();

  // Calculate stats from real data
  const calculateStats = () => {
    if (!bookings) return null;

    // Total bookings
    const totalBookings = bookings.length;

    // Today's revenue
    const todayRevenue = todayBookings?.reduce((sum, booking) => sum + booking.total_amount, 0) || 0;

    // Total revenue
    const totalRevenue = bookings.reduce((sum, booking) => sum + booking.total_amount, 0);

    // Average booking value
    const avgBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;

    // Confirmed bookings
    const confirmedCount = bookings.filter(b => b.status === 'Confirmed').length;

    // Pending bookings
    const pendingCount = bookings.filter(b => b.status === 'Pending').length;

    return {
      totalBookings,
      todayRevenue,
      totalRevenue,
      avgBookingValue,
      confirmedCount,
      pendingCount,
    };
  };

  const stats = calculateStats();

  const statsCards = stats ? [
    {
      title: "Total Bookings",
      value: stats.totalBookings.toString(),
      change: `${stats.confirmedCount} confirmed`,
      trend: "up",
      icon: Calendar,
      color: "text-blue-600"
    },
    {
      title: "Revenue Today",
      value: `$${stats.todayRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: `Total: $${stats.totalRevenue.toLocaleString()}`,
      trend: "up",
      icon: DollarSign,
      color: "text-green-600"
    },
    {
      title: "Pending Bookings",
      value: stats.pendingCount.toString(),
      change: "Need confirmation",
      trend: stats.pendingCount > 0 ? "neutral" : "up",
      icon: AlertCircle,
      color: stats.pendingCount > 0 ? "text-orange-600" : "text-green-600"
    },
    {
      title: "Avg Booking Value",
      value: `$${stats.avgBookingValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "Per booking",
      trend: "up",
      icon: TrendingUp,
      color: "text-purple-600"
    }
  ] : [];

  // Recent activity from bookings (latest 5)
  const recentActivity = bookings?.slice(0, 5).map(booking => ({
    type: booking.status.toLowerCase(),
    guest: booking.customer_name,
    date: booking.booking_date,
    time: booking.booking_time,
    amount: booking.total_amount,
  })) || [];

  // Show loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton variant="rectangular" className="h-24" />
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <Skeleton variant="text" className="h-6 w-40 mb-4" />
            <Skeleton variant="rectangular" className="h-64" />
          </Card>
          <Card className="p-6">
            <Skeleton variant="text" className="h-6 w-40 mb-4" />
            <Skeleton variant="rectangular" className="h-64" />
          </Card>
        </div>
      </div>
    );
  }

  // Show error state
  if (isError) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <Card className="p-12 text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Failed to Load Data</h2>
          <p className="text-gray-600 mb-6">We couldn't fetch your dashboard data. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Reload Dashboard
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold mt-2 text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>
          <div className="space-y-4">
            {recentActivity.length > 0 ? (
              recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div className="flex items-center gap-3">
                    {activity.type === "confirmed" && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {activity.type === "pending" && <AlertCircle className="w-5 h-5 text-orange-600" />}
                    {activity.type === "cancelled" && <AlertCircle className="w-5 h-5 text-red-600" />}
                    {activity.type === "completed" && <CheckCircle className="w-5 h-5 text-blue-600" />}
                    <div>
                      <p className="font-medium">{activity.guest}</p>
                      <p className="text-sm text-gray-600">{activity.date} at {activity.time}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">${activity.amount.toFixed(2)}</span>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No recent activity</p>
            )}
          </div>
        </Card>

        {/* Upcoming Bookings */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Upcoming Bookings</h2>
          <div className="space-y-4">
            {upcomingBookings && upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking, index) => (
                <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div>
                    <p className="font-medium">{booking.customer_name}</p>
                    <p className="text-sm text-gray-600">{booking.booking_date} at {booking.booking_time}</p>
                    <p className="text-sm text-gray-500">{booking.guest_count} guests</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      booking.status === "Confirmed" 
                        ? "bg-green-100 text-green-700" 
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {booking.status}
                    </span>
                    <p className="text-sm font-semibold mt-2">${booking.total_amount.toFixed(2)}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-8">No upcoming bookings</p>
            )}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-gray-50 transition-colors">
            <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Check In</p>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-gray-50 transition-colors">
            <Calendar className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">New Reservation</p>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-gray-50 transition-colors">
            <DollarSign className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Post Charge</p>
          </button>
          <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary hover:bg-gray-50 transition-colors">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Check Out</p>
          </button>
          <button 
            onClick={() => window.open('/consumer', '_blank')}
            className="p-4 border-2 border-purple-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
          >
            <Globe className="w-8 h-8 mx-auto mb-2 text-purple-600" />
            <p className="text-sm font-medium text-purple-600">Consumer Portal</p>
          </button>
        </div>
      </Card>
    </div>
  );
}

