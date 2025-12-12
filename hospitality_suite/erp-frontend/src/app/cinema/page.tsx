'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Film, Calendar, Users, DollarSign, Ticket, Clock,
  Plus, ArrowRight, TrendingUp, Popcorn
} from 'lucide-react';

export default function CinemaPage() {
  const [selectedDate, setSelectedDate] = useState('today');

  const metrics = [
    {
      label: 'Today\'s Shows',
      value: '24',
      change: 'Across 6 screens',
      icon: Film,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Tickets Sold',
      value: '1,847',
      change: '+18.2% vs yesterday',
      icon: Ticket,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Today\'s Revenue',
      value: '$18,470',
      change: '+12.4% vs yesterday',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Occupancy Rate',
      value: '76%',
      change: '1,847 / 2,430 seats',
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const quickActions = [
    {
      title: 'Add Show Time',
      description: 'Schedule a new showing',
      href: '/cinema/shows/new',
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      title: 'Sell Tickets',
      description: 'Point of sale for tickets',
      href: '/cinema/box-office',
      icon: Ticket,
      color: 'bg-purple-500'
    },
    {
      title: 'Add Movie',
      description: 'Add new movie to catalog',
      href: '/cinema/movies/new',
      icon: Film,
      color: 'bg-green-500'
    },
    {
      title: 'Concessions',
      description: 'Manage snacks & drinks',
      href: '/cinema/concessions',
      icon: Popcorn,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Movie Catalog',
      description: 'Manage your movie library',
      href: '/cinema/movies',
      icon: Film,
      count: '45 active movies'
    },
    {
      title: 'Show Schedule',
      description: 'Manage showtimes',
      href: '/cinema/shows',
      icon: Calendar,
      count: '24 shows today'
    },
    {
      title: 'Seat Selection',
      description: 'Interactive seat booking',
      href: '/cinema/seat-selection',
      icon: Users,
      count: '6 screens'
    },
    {
      title: 'Box Office',
      description: 'Ticket sales & reservations',
      href: '/cinema/box-office',
      icon: Ticket,
      count: '1,847 sold today'
    },
    {
      title: 'Concessions',
      description: 'Snacks & beverages',
      href: '/cinema/concessions',
      icon: Popcorn,
      count: '$4,230 today'
    },
    {
      title: 'Pricing & Promotions',
      description: 'Ticket pricing rules',
      href: '/cinema/pricing',
      icon: DollarSign,
      count: '5 price tiers'
    },
    {
      title: 'Analytics',
      description: 'Box office reports',
      href: '/cinema/analytics',
      icon: TrendingUp,
      count: 'View reports'
    },
    {
      title: 'Loyalty Program',
      description: 'Member rewards',
      href: '/cinema/loyalty',
      icon: Users,
      count: '2,340 members'
    }
  ];

  const nowShowing = [
    {
      id: 'mov-001',
      title: 'The Space Odyssey',
      rating: 'PG-13',
      duration: '148 min',
      genre: 'Sci-Fi',
      poster: '🚀',
      showtimes: ['10:00 AM', '1:30 PM', '5:00 PM', '8:30 PM'],
      occupancy: 82,
      revenue: 5420
    },
    {
      id: 'mov-002',
      title: 'Mystery Manor',
      rating: 'R',
      duration: '122 min',
      genre: 'Thriller',
      poster: '🏚️',
      showtimes: ['11:00 AM', '2:00 PM', '6:30 PM', '9:45 PM'],
      occupancy: 68,
      revenue: 3890
    },
    {
      id: 'mov-003',
      title: 'Family Fun Adventure',
      rating: 'G',
      duration: '95 min',
      genre: 'Animation',
      poster: '🎨',
      showtimes: ['9:30 AM', '12:00 PM', '3:30 PM', '6:00 PM'],
      occupancy: 91,
      revenue: 6250
    },
    {
      id: 'mov-004',
      title: 'Action Heroes 3',
      rating: 'PG-13',
      duration: '135 min',
      genre: 'Action',
      poster: '💥',
      showtimes: ['10:30 AM', '2:30 PM', '7:00 PM', '10:00 PM'],
      occupancy: 75,
      revenue: 4910
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">Movie Theater Management</h1>
            <p className="text-sm text-gray-600 mt-1">Manage showtimes, tickets, and concessions</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="today">Today</option>
              <option value="tomorrow">Tomorrow</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
            </select>
            <Link
              href="/cinema/shows/new"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Show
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
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
              <p className="text-sm text-gray-900 font-medium mb-1">{metric.label}</p>
              <p className="text-xs text-gray-600">{metric.change}</p>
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

            {/* Cinema Modules */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Cinema Modules</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module, index) => (
                  <Link
                    key={index}
                    href={module.href}
                    className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors">
                        <module.icon className="w-5 h-5 text-purple-600" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{module.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                    <span className="text-xs text-gray-500">{module.count}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Now Showing */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Now Showing</h2>
                <Link href="/cinema/movies" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {nowShowing.map((movie) => (
                  <div key={movie.id} className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                    <div className="flex gap-3 mb-3">
                      <div className="w-16 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-3xl">
                        {movie.poster}
                      </div>
                      <div className="flex-1">
                        <Link href={`/cinema/movies/${movie.id}`} className="font-semibold text-gray-900 hover:text-blue-600 block mb-1">
                          {movie.title}
                        </Link>
                        <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                          <span className="px-2 py-0.5 bg-gray-100 rounded">{movie.rating}</span>
                          <span>{movie.duration}</span>
                          <span>•</span>
                          <span>{movie.genre}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {movie.showtimes.slice(0, 2).map((time, idx) => (
                        <Link
                          key={idx}
                          href={`/cinema/seat-selection?movie=${movie.id}&time=${time}`}
                          className="px-3 py-1 text-xs bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
                        >
                          {time}
                        </Link>
                      ))}
                      {movie.showtimes.length > 2 && (
                        <span className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-lg">
                          +{movie.showtimes.length - 2} more
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{movie.occupancy}% full</span>
                      <span className="font-semibold text-green-600">{formatCurrency(movie.revenue)}</span>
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
