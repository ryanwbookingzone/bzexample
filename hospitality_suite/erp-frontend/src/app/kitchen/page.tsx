'use client';

import { useState, useEffect } from 'react';
import { Clock, ChefHat, AlertCircle, CheckCircle, Flame } from 'lucide-react';
import { Card, Badge } from '@/shared/components/ui';
import toast from 'react-hot-toast';

interface Order {
  id: string;
  orderNumber: string;
  items: Array<{ name: string; quantity: number; notes?: string }>;
  station: 'grill' | 'fry' | 'salad' | 'dessert' | 'drinks';
  priority: 'normal' | 'urgent';
  status: 'new' | 'preparing' | 'ready';
  customer: string;
  elapsed: number; // minutes
  fireTime?: number; // minutes until needs to be fired
}

export default function KitchenDisplayPage() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: 'ORD-12345',
      items: [
        { name: 'Bacon Cheeseburger', quantity: 2, notes: 'No pickles' },
        { name: 'French Fries', quantity: 2 },
      ],
      station: 'grill',
      priority: 'urgent',
      status: 'new',
      customer: 'Table 5',
      elapsed: 15,
    },
    {
      id: '2',
      orderNumber: 'ORD-12346',
      items: [
        { name: 'Caesar Salad', quantity: 1 },
        { name: 'Grilled Chicken', quantity: 1, notes: 'Extra dressing' },
      ],
      station: 'salad',
      priority: 'normal',
      status: 'preparing',
      customer: 'Table 12',
      elapsed: 8,
    },
    {
      id: '3',
      orderNumber: 'ORD-12347',
      items: [
        { name: 'Buffalo Wings', quantity: 1 },
        { name: 'Onion Rings', quantity: 1 },
      ],
      station: 'fry',
      priority: 'normal',
      status: 'new',
      customer: 'Lane 3',
      elapsed: 2,
      fireTime: 5,
    },
    {
      id: '4',
      orderNumber: 'ORD-12348',
      items: [
        { name: 'Chocolate Lava Cake', quantity: 2 },
        { name: 'Ice Cream', quantity: 2 },
      ],
      station: 'dessert',
      priority: 'normal',
      status: 'ready',
      customer: 'Table 8',
      elapsed: 12,
    },
  ]);

  const [selectedStation, setSelectedStation] = useState<string>('all');

  // Simulate elapsed time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prev) =>
        prev.map((order) => ({
          ...order,
          elapsed: order.elapsed + 1,
        }))
      );
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const filteredOrders =
    selectedStation === 'all'
      ? orders
      : orders.filter((o) => o.station === selectedStation);

  const stats = {
    total: orders.length,
    new: orders.filter((o) => o.status === 'new').length,
    preparing: orders.filter((o) => o.status === 'preparing').length,
    ready: orders.filter((o) => o.status === 'ready').length,
  };

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    
    const statusMessages = {
      new: 'Order marked as new',
      preparing: 'Started preparing order',
      ready: 'Order ready for pickup!',
    };
    
    toast.success(statusMessages[newStatus]);
  };

  const handleCompleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
    toast.success('Order completed and removed from queue');
  };

  const stationColors = {
    grill: 'bg-red-100 text-red-700',
    fry: 'bg-orange-100 text-orange-700',
    salad: 'bg-green-100 text-green-700',
    dessert: 'bg-pink-100 text-pink-700',
    drinks: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className="space-y-6 p-4 md:p-6 lg:p-8 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ChefHat className="h-8 w-8 text-orange-600" />
            Kitchen Display System
          </h1>
          <p className="text-gray-600 mt-1">Live order management for kitchen staff</p>
        </div>
        
        {/* Station Filter */}
        <select
          value={selectedStation}
          onChange={(e) => setSelectedStation(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg font-medium focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Stations</option>
          <option value="grill">Grill</option>
          <option value="fry">Fryer</option>
          <option value="salad">Salad</option>
          <option value="dessert">Dessert</option>
          <option value="drinks">Drinks</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-white">
          <div className="text-sm text-gray-600 mb-1">Total Orders</div>
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
        </Card>
        <Card className="p-4 bg-white">
          <div className="text-sm text-gray-600 mb-1 flex items-center gap-1">
            <AlertCircle className="h-4 w-4" />
            New
          </div>
          <div className="text-3xl font-bold text-orange-600">{stats.new}</div>
        </Card>
        <Card className="p-4 bg-white">
          <div className="text-sm text-gray-600 mb-1 flex items-center gap-1">
            <Clock className="h-4 w-4" />
            Preparing
          </div>
          <div className="text-3xl font-bold text-blue-600">{stats.preparing}</div>
        </Card>
        <Card className="p-4 bg-white">
          <div className="text-sm text-gray-600 mb-1 flex items-center gap-1">
            <CheckCircle className="h-4 w-4" />
            Ready
          </div>
          <div className="text-3xl font-bold text-green-600">{stats.ready}</div>
        </Card>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredOrders.map((order) => {
          const isUrgent = order.elapsed > 10 || order.priority === 'urgent';
          const borderColor = isUrgent
            ? 'border-red-500 border-2'
            : order.status === 'ready'
            ? 'border-green-500 border-2'
            : 'border-gray-200';

          return (
            <Card
              key={order.id}
              className={`p-6 ${borderColor} ${isUrgent ? 'animate-pulse-slow' : ''}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="font-mono text-lg font-bold text-gray-900">
                    {order.orderNumber}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{order.customer}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge
                    variant={isUrgent ? 'error' : 'default'}
                    className={stationColors[order.station]}
                  >
                    {order.station.toUpperCase()}
                  </Badge>
                  {order.fireTime && (
                    <div className="flex items-center gap-1 text-sm text-orange-600 font-medium">
                      <Flame className="h-4 w-4" />
                      Fire in {order.fireTime}m
                    </div>
                  )}
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {order.items.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">
                          {item.quantity}x {item.name}
                        </div>
                        {item.notes && (
                          <div className="text-sm text-orange-600 mt-1 font-medium">
                            Note: {item.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Timer */}
              <div className="flex items-center gap-2 mb-4 p-3 bg-gray-100 rounded-lg">
                <Clock
                  className={`h-5 w-5 ${isUrgent ? 'text-red-600' : 'text-gray-600'}`}
                />
                <span
                  className={`text-lg font-bold ${
                    isUrgent ? 'text-red-600' : 'text-gray-900'
                  }`}
                >
                  {order.elapsed} min
                </span>
                {isUrgent && (
                  <Badge variant="error" size="sm" className="ml-auto">
                    URGENT
                  </Badge>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {order.status === 'new' && (
                  <button
                    onClick={() => handleStatusChange(order.id, 'preparing')}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Start Preparing
                  </button>
                )}
                {order.status === 'preparing' && (
                  <button
                    onClick={() => handleStatusChange(order.id, 'ready')}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    Mark Ready
                  </button>
                )}
                {order.status === 'ready' && (
                  <button
                    onClick={() => handleCompleteOrder(order.id)}
                    className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
                  >
                    Complete
                  </button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <Card className="p-12 text-center">
          <ChefHat className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">No orders in queue</p>
          <p className="text-gray-500 mt-2">Orders will appear here as they come in</p>
        </Card>
      )}
    </div>
  );
}

