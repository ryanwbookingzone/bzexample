'use client';

/**
 * Kitchen Display System (KDS)
 * Real-time order queue for kitchen staff
 * Receives orders from POS system
 */

import React, { useState, useEffect } from 'react';
import { Clock, CheckCircle, AlertCircle, ChefHat, Filter } from 'lucide-react';

interface Order {
  id: string;
  orderNumber: number;
  items: OrderItem[];
  customerName: string;
  station: string;
  status: 'pending' | 'preparing' | 'ready';
  priority: 'normal' | 'urgent';
  placedAt: Date;
  prepTime: number; // minutes
}

interface OrderItem {
  name: string;
  quantity: number;
  notes?: string;
}

export default function KDSPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStation, setSelectedStation] = useState<string>('All');

  useEffect(() => {
    // TODO: Subscribe to Supabase real-time
    // supabase.channel('orders').on('postgres_changes', ...)
    
    // Mock data for now
    const mockOrders: Order[] = [
      {
        id: '1',
        orderNumber: 101,
        items: [
          { name: 'Large Pizza', quantity: 1, notes: 'Extra cheese' },
          { name: 'Chicken Wings', quantity: 2 }
        ],
        customerName: 'John D.',
        station: 'Kitchen',
        status: 'pending',
        priority: 'urgent',
        placedAt: new Date(Date.now() - 180000), // 3 mins ago
        prepTime: 15
      },
      {
        id: '2',
        orderNumber: 102,
        items: [
          { name: 'Nachos', quantity: 3 }
        ],
        customerName: 'Sarah M.',
        station: 'Kitchen',
        status: 'preparing',
        priority: 'normal',
        placedAt: new Date(Date.now() - 300000), // 5 mins ago
        prepTime: 10
      },
      {
        id: '3',
        orderNumber: 103,
        items: [
          { name: 'Soda', quantity: 4 },
          { name: 'Water', quantity: 2 }
        ],
        customerName: 'Mike R.',
        station: 'Bar',
        status: 'pending',
        priority: 'normal',
        placedAt: new Date(Date.now() - 60000), // 1 min ago
        prepTime: 2
      }
    ];
    setOrders(mockOrders);

    // Simulate real-time updates
    const interval = setInterval(() => {
      // TODO: Replace with real Supabase subscription
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const stations = ['All', 'Kitchen', 'Bar', 'Grill', 'Fry Station'];

  const filteredOrders = selectedStation === 'All' 
    ? orders 
    : orders.filter(o => o.station === selectedStation);

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    // Sort by priority first, then by time
    if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
    if (a.priority !== 'urgent' && b.priority === 'urgent') return 1;
    return a.placedAt.getTime() - b.placedAt.getTime();
  });

  const getTimeElapsed = (placedAt: Date): string => {
    const elapsed = Math.floor((Date.now() - placedAt.getTime()) / 1000 / 60);
    return `${elapsed} min${elapsed !== 1 ? 's' : ''}`;
  };

  const getTimeColor = (placedAt: Date, prepTime: number, status: string): string => {
    const elapsed = (Date.now() - placedAt.getTime()) / 1000 / 60;
    if (status === 'ready') return 'text-green-600';
    if (elapsed > prepTime * 1.5) return 'text-red-600';
    if (elapsed > prepTime) return 'text-orange-600';
    return 'text-gray-600';
  };

  const handleBump = (orderId: string) => {
    // TODO: Update order status in Supabase
    setOrders(orders.map(o => 
      o.id === orderId 
        ? { ...o, status: o.status === 'pending' ? 'preparing' : 'ready' as any }
        : o
    ));
  };

  const handleComplete = (orderId: string) => {
    // TODO: Mark complete in Supabase
    setOrders(orders.filter(o => o.id !== orderId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-red-100 text-red-700 border-red-300';
      case 'preparing': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'ready': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <ChefHat size={36} className="text-purple-400" />
            <div>
              <h1 className="text-3xl font-bold">Kitchen Display</h1>
              <p className="text-gray-400">{filteredOrders.length} active orders</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-gray-400">
              {new Date().toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>

        {/* Station Filter */}
        <div className="flex items-center gap-2 bg-gray-800 p-2 rounded-lg">
          <Filter size={20} className="text-gray-400" />
          {stations.map(station => (
            <button
              key={station}
              onClick={() => setSelectedStation(station)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStation === station
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {station}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Grid */}
      {sortedOrders.length === 0 ? (
        <div className="text-center py-20">
          <ChefHat size={64} className="mx-auto mb-4 text-gray-600" />
          <p className="text-xl text-gray-400">No pending orders</p>
          <p className="text-gray-500 mt-2">New orders will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedOrders.map(order => (
            <div
              key={order.id}
              className={`bg-gray-800 rounded-xl p-4 border-2 ${
                order.priority === 'urgent' ? 'border-red-500 shadow-lg shadow-red-500/20' : 'border-gray-700'
              }`}
            >
              {/* Order Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-2xl font-bold text-purple-400">#{order.orderNumber}</div>
                  <div className="text-sm text-gray-400">{order.customerName}</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </span>
                  {order.priority === 'urgent' && (
                    <span className="flex items-center gap-1 text-xs text-red-400">
                      <AlertCircle size={14} />
                      URGENT
                    </span>
                  )}
                </div>
              </div>

              {/* Station & Time */}
              <div className="flex items-center justify-between mb-4 text-sm">
                <span className="text-gray-400">{order.station}</span>
                <span className={`flex items-center gap-1 font-medium ${getTimeColor(order.placedAt, order.prepTime, order.status)}`}>
                  <Clock size={14} />
                  {getTimeElapsed(order.placedAt)}
                </span>
              </div>

              {/* Order Items */}
              <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="bg-gray-700 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="flex items-center justify-center w-6 h-6 bg-purple-600 rounded-full text-sm font-bold">
                        {item.quantity}
                      </span>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    {item.notes && (
                      <div className="text-xs text-yellow-400 ml-8">
                        ⚠️ {item.notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                {order.status !== 'ready' && (
                  <button
                    onClick={() => handleBump(order.id)}
                    className={`w-full py-2 rounded-lg font-medium transition-colors ${
                      order.status === 'pending'
                        ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {order.status === 'pending' ? 'Start Preparing' : 'Mark Ready'}
                  </button>
                )}
                {order.status === 'ready' && (
                  <button
                    onClick={() => handleComplete(order.id)}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Complete Order
                  </button>
                )}
              </div>

              {/* Prep Time Indicator */}
              <div className="mt-3 pt-3 border-t border-gray-700">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Prep Time: {order.prepTime} min</span>
                  <span>{Math.round((Date.now() - order.placedAt.getTime()) / 1000 / 60 / order.prepTime * 100)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      (Date.now() - order.placedAt.getTime()) / 1000 / 60 > order.prepTime * 1.5
                        ? 'bg-red-500'
                        : (Date.now() - order.placedAt.getTime()) / 1000 / 60 > order.prepTime
                        ? 'bg-orange-500'
                        : 'bg-green-500'
                    }`}
                    style={{
                      width: `${Math.min(100, (Date.now() - order.placedAt.getTime()) / 1000 / 60 / order.prepTime * 100)}%`
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
