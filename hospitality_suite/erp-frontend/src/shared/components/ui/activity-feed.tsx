'use client';

import { useState, useEffect } from 'react';
import { Activity, User, Calendar, DollarSign, Gift, Settings, AlertCircle } from 'lucide-react';
import { Badge } from './badge';

export interface ActivityItem {
  id: string;
  type: 'booking' | 'customer' | 'staff' | 'payment' | 'system' | 'maintenance' | 'event';
  action: string;
  user: string;
  details?: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

interface ActivityFeedProps {
  items?: ActivityItem[];
  maxItems?: number;
  showFilters?: boolean;
  className?: string;
}

export function ActivityFeed({
  items,
  maxItems = 20,
  showFilters = true,
  className = '',
}: ActivityFeedProps) {
  const [activities, setActivities] = useState<ActivityItem[]>(items || []);
  const [filter, setFilter] = useState<string>('all');

  // Mock activity data if none provided
  useEffect(() => {
    if (!items || items.length === 0) {
      const mockActivities: ActivityItem[] = [
        {
          id: '1',
          type: 'booking',
          action: 'created a new booking',
          user: 'Sarah Johnson',
          details: 'Booking #12345 for Bowling Lane 5',
          timestamp: new Date(Date.now() - 5 * 60000),
          metadata: { bookingId: '12345', activity: 'Bowling' },
        },
        {
          id: '2',
          type: 'customer',
          action: 'updated customer profile',
          user: 'Mike Wilson',
          details: 'Alice Johnson - Added VIP status',
          timestamp: new Date(Date.now() - 15 * 60000),
          metadata: { customerId: 'CUST-001', status: 'VIP' },
        },
        {
          id: '3',
          type: 'payment',
          action: 'processed payment',
          user: 'System',
          details: '$125.00 for Booking #12340',
          timestamp: new Date(Date.now() - 30 * 60000),
          metadata: { amount: 125, bookingId: '12340' },
        },
        {
          id: '4',
          type: 'staff',
          action: 'checked in for shift',
          user: 'Emily Davis',
          details: 'Shift: 2:00 PM - 10:00 PM',
          timestamp: new Date(Date.now() - 2 * 3600000),
          metadata: { shiftStart: '14:00', shiftEnd: '22:00' },
        },
        {
          id: '5',
          type: 'event',
          action: 'created new event',
          user: 'John Smith',
          details: 'TechCorp Team Building - 50 attendees',
          timestamp: new Date(Date.now() - 3 * 3600000),
          metadata: { eventId: 'EVT-002', attendees: 50 },
        },
        {
          id: '6',
          type: 'maintenance',
          action: 'reported maintenance issue',
          user: 'David Brown',
          details: 'Bowling Lane 5 Ball Return Jammed',
          timestamp: new Date(Date.now() - 4 * 3600000),
          metadata: { ticketId: 'MNT-001', priority: 'urgent' },
        },
        {
          id: '7',
          type: 'system',
          action: 'updated settings',
          user: 'Admin',
          details: 'Changed operating hours',
          timestamp: new Date(Date.now() - 5 * 3600000),
        },
        {
          id: '8',
          type: 'booking',
          action: 'cancelled booking',
          user: 'Sarah Johnson',
          details: 'Booking #12338 cancelled by customer',
          timestamp: new Date(Date.now() - 6 * 3600000),
          metadata: { bookingId: '12338', reason: 'Customer request' },
        },
      ];
      setActivities(mockActivities);
    }
  }, [items]);

  const filteredActivities = filter === 'all'
    ? activities
    : activities.filter((a) => a.type === filter);

  const displayedActivities = filteredActivities.slice(0, maxItems);

  const iconMap = {
    booking: Calendar,
    customer: User,
    staff: User,
    payment: DollarSign,
    system: Settings,
    maintenance: AlertCircle,
    event: Gift,
  };

  const colorMap = {
    booking: 'text-blue-600 bg-blue-50',
    customer: 'text-purple-600 bg-purple-50',
    staff: 'text-indigo-600 bg-indigo-50',
    payment: 'text-green-600 bg-green-50',
    system: 'text-gray-600 bg-gray-50',
    maintenance: 'text-red-600 bg-red-50',
    event: 'text-pink-600 bg-pink-50',
  };

  const getRelativeTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Activity Feed</h3>
          <Badge variant="default" size="sm">
            {filteredActivities.length}
          </Badge>
        </div>
        {showFilters && (
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1"
          >
            <option value="all">All Activity</option>
            <option value="booking">Bookings</option>
            <option value="customer">Customers</option>
            <option value="staff">Staff</option>
            <option value="payment">Payments</option>
            <option value="event">Events</option>
            <option value="maintenance">Maintenance</option>
            <option value="system">System</option>
          </select>
        )}
      </div>

      {/* Activity List */}
      <div className="divide-y divide-gray-100">
        {displayedActivities.length === 0 ? (
          <div className="p-8 text-center">
            <Activity className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-600">No activity to show</p>
            <p className="text-sm text-gray-500 mt-1">Activity will appear here as actions are performed</p>
          </div>
        ) : (
          displayedActivities.map((activity) => {
            const Icon = iconMap[activity.type];
            const colorClass = colorMap[activity.type];

            return (
              <div
                key={activity.id}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex gap-3">
                  {/* Icon */}
                  <div className={`flex-shrink-0 p-2 rounded-lg ${colorClass}`}>
                    <Icon className="h-4 w-4" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">
                          <span className="font-medium">{activity.user}</span>{' '}
                          <span className="text-gray-600">{activity.action}</span>
                        </p>
                        {activity.details && (
                          <p className="text-sm text-gray-600 mt-1">{activity.details}</p>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {getRelativeTime(activity.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      {filteredActivities.length > maxItems && (
        <div className="p-3 border-t border-gray-200 text-center">
          <button
            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            onClick={() => {/* Navigate to full activity log */}}
          >
            View all activity ({filteredActivities.length} total)
          </button>
        </div>
      )}
    </div>
  );
}

