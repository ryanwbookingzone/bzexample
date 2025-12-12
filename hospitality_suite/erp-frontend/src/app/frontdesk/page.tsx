'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  DoorOpen, Users, KeyRound, CreditCard, Bell, Calendar,
  Plus, ArrowRight, UserCheck, UserX, Clock, MessageSquare
} from 'lucide-react';

export default function FrontDeskPage() {
  const [selectedDate, setSelectedDate] = useState('today');

  const metrics = [
    {
      label: 'Occupancy Rate',
      value: '87%',
      change: '156 / 180 rooms',
      icon: DoorOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Check-ins Today',
      value: '24',
      change: 'Expected arrivals',
      icon: UserCheck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Check-outs Today',
      value: '18',
      change: 'Expected departures',
      icon: UserX,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Today\'s Revenue',
      value: '$12,450',
      change: '+8.2% vs yesterday',
      icon: CreditCard,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const quickActions = [
    {
      title: 'New Reservation',
      description: 'Book a room',
      href: '/reservations/new',
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      title: 'Check-in Guest',
      description: 'Process arrival',
      href: '/frontdesk/checkin',
      icon: UserCheck,
      color: 'bg-green-500'
    },
    {
      title: 'Check-out Guest',
      description: 'Process departure & settle',
      href: '/frontdesk/checkout',
      icon: UserX,
      color: 'bg-purple-500'
    },
    {
      title: 'Guest Messages',
      description: 'Handle requests',
      href: '/frontdesk/messages',
      icon: MessageSquare,
      color: 'bg-orange-500'
    }
  ];

  const modules = [
    {
      title: 'Reservations',
      description: 'Manage bookings',
      href: '/reservations',
      icon: Calendar,
      count: '156 active'
    },
    {
      title: 'Check-in/Check-out',
      description: 'Guest arrivals & departures',
      href: '/frontdesk/checkinout',
      icon: DoorOpen,
      count: '42 today'
    },
    {
      title: 'Room Assignment',
      description: 'Allocate rooms',
      href: '/frontdesk/rooms',
      icon: KeyRound,
      count: '180 rooms'
    },
    {
      title: 'Guest Folios',
      description: 'Billing & charges',
      href: '/frontdesk/folios',
      icon: CreditCard,
      count: '156 open'
    },
    {
      title: 'Guest Services',
      description: 'Requests & concierge',
      href: '/frontdesk/services',
      icon: Bell,
      count: '12 pending'
    },
    {
      title: 'Night Audit',
      description: 'Daily reconciliation',
      href: '/frontdesk/night-audit',
      icon: Clock,
      count: 'Scheduled'
    },
    {
      title: 'Guest Directory',
      description: 'In-house guests',
      href: '/frontdesk/guests',
      icon: Users,
      count: '156 guests'
    },
    {
      title: 'Front Desk Reports',
      description: 'Daily operations',
      href: '/frontdesk/reports',
      icon: DoorOpen,
      count: 'View reports'
    }
  ];

  const expectedArrivals = [
    {
      id: 'res-001',
      name: 'John Smith',
      room: '205',
      checkIn: '2:00 PM',
      nights: 3,
      roomType: 'Deluxe Suite',
      status: 'Confirmed'
    },
    {
      id: 'res-002',
      name: 'Sarah Johnson',
      room: '312',
      checkIn: '3:00 PM',
      nights: 2,
      roomType: 'Standard Room',
      status: 'Confirmed'
    },
    {
      id: 'res-003',
      name: 'Mike Williams',
      room: '410',
      checkIn: '4:00 PM',
      nights: 5,
      roomType: 'Executive Suite',
      status: 'Late Arrival'
    },
    {
      id: 'res-004',
      name: 'Emily Davis',
      room: '108',
      checkIn: '1:00 PM',
      nights: 1,
      roomType: 'Standard Room',
      status: 'Confirmed'
    }
  ];

  const expectedDepartures = [
    {
      id: 'res-101',
      name: 'Robert Brown',
      room: '315',
      checkOut: '11:00 AM',
      balance: 850,
      status: 'Settled'
    },
    {
      id: 'res-102',
      name: 'Lisa Anderson',
      room: '202',
      checkOut: '12:00 PM',
      balance: 1250,
      status: 'Pending Payment'
    },
    {
      id: 'res-103',
      name: 'James Wilson',
      room: '408',
      checkOut: '10:00 AM',
      balance: 0,
      status: 'Late Checkout'
    }
  ];

  const roomStatus = [
    { status: 'Occupied', count: 156, color: 'bg-green-500' },
    { status: 'Vacant Clean', count: 18, color: 'bg-blue-500' },
    { status: 'Dirty', count: 6, color: 'bg-orange-500' },
    { status: 'Out of Service', count: 0, color: 'bg-red-500' }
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
        return 'bg-green-100 text-green-800';
      case 'Late Arrival':
        return 'bg-yellow-100 text-yellow-800';
      case 'Settled':
        return 'bg-green-100 text-green-800';
      case 'Pending Payment':
        return 'bg-yellow-100 text-yellow-800';
      case 'Late Checkout':
        return 'bg-red-100 text-red-800';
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
            <h1 className="text-2xl font-semibold text-gray-800">Front Desk Management</h1>
            <p className="text-sm text-gray-600 mt-1">Guest check-in, check-out, and room management</p>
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
              href="/reservations/new"
              className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Reservation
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

            {/* Room Status Overview */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Room Status Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {roomStatus.map((status, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className={`w-12 h-12 ${status.color} rounded-lg flex items-center justify-center mb-3`}>
                      <span className="text-2xl font-bold text-white">{status.count}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{status.status}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Arrivals */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-green-600" />
                  <h2 className="text-lg font-semibold text-gray-800">Expected Arrivals</h2>
                </div>
                <Link href="/frontdesk/arrivals" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {expectedArrivals.map((arrival) => (
                  <div key={arrival.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Link href={`/reservations/${arrival.id}`} className="font-medium text-gray-900 hover:text-blue-600">
                          {arrival.name}
                        </Link>
                        <p className="text-xs text-gray-600">{arrival.roomType}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(arrival.status)}`}>
                        {arrival.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <KeyRound className="w-4 h-4 text-gray-500" />
                        <span className="font-medium text-gray-700">Room {arrival.room}</span>
                      </div>
                      <span className="text-gray-600">{arrival.checkIn}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{arrival.nights} nights</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Front Desk Modules */}
            <div className="bg-white rounded-xl shadow-soft p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Front Desk Modules</h2>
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

          {/* Right Column - Expected Departures */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <UserX className="w-5 h-5 text-purple-600" />
                  <h2 className="text-lg font-semibold text-gray-800">Expected Departures</h2>
                </div>
                <Link href="/frontdesk/departures" className="text-sm text-blue-600 hover:text-blue-800">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {expectedDepartures.map((departure) => (
                  <div key={departure.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Link href={`/reservations/${departure.id}`} className="font-medium text-gray-900 hover:text-blue-600">
                          {departure.name}
                        </Link>
                        <p className="text-xs text-gray-600">Room {departure.room}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(departure.status)}`}>
                        {departure.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">{departure.checkOut}</span>
                      <span className={`font-semibold ${departure.balance > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                        {departure.balance > 0 ? formatCurrency(departure.balance) : 'Paid'}
                      </span>
                    </div>
                    {departure.balance > 0 && (
                      <Link
                        href={`/frontdesk/checkout/${departure.id}`}
                        className="mt-2 w-full px-3 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
                      >
                        Process Checkout
                      </Link>
                    )}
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
