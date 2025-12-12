'use client';

import { useState, useEffect } from 'react';
import { Clock, AlertCircle, CheckCircle, ChefHat, Flame, TrendingUp } from 'lucide-react';

interface OrderItem {
  id: string;
  itemName: string;
  quantity: number;
  specialInstructions?: string;
  station: 'grill' | 'salad' | 'fryer' | 'pastry' | 'bar';
  prepTime: number; // minutes
  fireTime?: number; // minutes to delay before starting
}

interface KitchenOrder {
  orderId: string;
  orderNumber: string;
  tableNumber: string;
  server: string;
  orderTime: Date;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'served';
  priority: 'normal' | 'rush';
  estimatedCompletionTime: Date;
  actualStartTime?: Date;
}

const MOCK_ORDERS: KitchenOrder[] = [
  {
    orderId: '001',
    orderNumber: 'ORD-12345',
    tableNumber: '12',
    server: 'Sarah',
    orderTime: new Date(Date.now() - 5 * 60000), // 5 min ago
    items: [
      { id: 'i1', itemName: 'Ribeye Steak (Medium)', quantity: 2, station: 'grill', prepTime: 15, specialInstructions: 'No salt' },
      { id: 'i2', itemName: 'Caesar Salad', quantity: 2, station: 'salad', prepTime: 5, fireTime: 10 },
      { id: 'i3', itemName: 'French Fries', quantity: 2, station: 'fryer', prepTime: 8, fireTime: 12 },
    ],
    status: 'preparing',
    priority: 'normal',
    estimatedCompletionTime: new Date(Date.now() + 10 * 60000),
    actualStartTime: new Date(Date.now() - 3 * 60000),
  },
  {
    orderId: '002',
    orderNumber: 'ORD-12346',
    tableNumber: '8',
    server: 'Mike',
    orderTime: new Date(Date.now() - 2 * 60000), // 2 min ago
    items: [
      { id: 'i4', itemName: 'Cheeseburger', quantity: 1, station: 'grill', prepTime: 10 },
      { id: 'i5', itemName: 'Onion Rings', quantity: 1, station: 'fryer', prepTime: 6 },
      { id: 'i6', itemName: 'IPA Beer', quantity: 1, station: 'bar', prepTime: 2 },
    ],
    status: 'pending',
    priority: 'rush',
    estimatedCompletionTime: new Date(Date.now() + 12 * 60000),
  },
  {
    orderId: '003',
    orderNumber: 'ORD-12347',
    tableNumber: '5',
    server: 'Lisa',
    orderTime: new Date(Date.now() - 12 * 60000), // 12 min ago
    items: [
      { id: 'i7', itemName: 'Grilled Chicken', quantity: 2, station: 'grill', prepTime: 12 },
      { id: 'i8', itemName: 'House Salad', quantity: 2, station: 'salad', prepTime: 5 },
    ],
    status: 'ready',
    priority: 'normal',
    estimatedCompletionTime: new Date(Date.now() - 2 * 60000),
    actualStartTime: new Date(Date.now() - 10 * 60000),
  },
];

export default function KitchenDisplaySystem() {
  const [orders, setOrders] = useState<KitchenOrder[]>(MOCK_ORDERS);
  const [selectedStation, setSelectedStation] = useState<string>('all');
  const [view, setView] = useState<'orders' | 'expediter'>('orders');

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setOrders(prevOrders => {
        return prevOrders.map(order => {
          if (order.status === 'pending') {
            // Auto-start orders after 30 seconds
            const timeSinceOrder = Date.now() - order.orderTime.getTime();
            if (timeSinceOrder > 30000) {
              return {
                ...order,
                status: 'preparing' as const,
                actualStartTime: new Date(),
              };
            }
          }
          return order;
        });
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const stations = ['all', 'grill', 'salad', 'fryer', 'pastry', 'bar'];

  const filteredOrders = orders.filter(order => {
    if (selectedStation === 'all') return true;
    return order.items.some(item => item.station === selectedStation);
  });

  const getOrderAge = (orderTime: Date) => {
    const minutes = Math.floor((Date.now() - orderTime.getTime()) / 60000);
    return minutes;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'preparing': return 'bg-blue-500';
      case 'ready': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: string, age: number) => {
    if (priority === 'rush') return 'border-red-500 bg-red-50';
    if (age > 15) return 'border-orange-500 bg-orange-50';
    return 'border-gray-300 bg-white';
  };

  const markOrderReady = (orderId: string) => {
    setOrders(orders.map(o => o.orderId === orderId ? { ...o, status: 'ready' as const } : o));
  };

  const getStationIcon = (station: string) => {
    switch (station) {
      case 'grill': return '🔥';
      case 'salad': return '🥗';
      case 'fryer': return '🍟';
      case 'pastry': return '🍰';
      case 'bar': return '🍺';
      default: return '🍽️';
    }
  };

  if (view === 'expediter') {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <ChefHat className="w-10 h-10" />
            Expediter View - All Stations
          </h1>
          <button
            onClick={() => setView('orders')}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold"
          >
            Switch to Station View
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stations.filter(s => s !== 'all').map(station => {
            const stationOrders = orders.filter(o => 
              o.items.some(item => item.station === station) && o.status !== 'ready'
            );
            const itemsInStation = stationOrders.flatMap(o => 
              o.items.filter(item => item.station === station)
            );

            return (
              <div key={station} className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 capitalize">
                  {getStationIcon(station)} {station}
                </h2>
                <div className="space-y-3">
                  {itemsInStation.length === 0 ? (
                    <p className="text-gray-400">No pending items</p>
                  ) : (
                    itemsInStation.map((item, idx) => (
                      <div key={idx} className="bg-gray-700 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{item.itemName}</span>
                          <span className="text-yellow-400 font-bold">×{item.quantity}</span>
                        </div>
                        {item.fireTime && (
                          <div className="mt-2 text-xs text-orange-400 flex items-center gap-1">
                            <Flame className="w-3 h-3" />
                            Fire in {item.fireTime} min
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <p className="text-sm text-gray-400">
                    {itemsInStation.length} items in queue
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <ChefHat className="w-10 h-10" />
          Kitchen Display System
        </h1>
        <div className="flex gap-4">
          <button
            onClick={() => setView('expediter')}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold"
          >
            Expediter View
          </button>
          <div className="text-right">
            <p className="text-sm text-gray-400">Active Orders</p>
            <p className="text-3xl font-bold">{orders.filter(o => o.status !== 'ready').length}</p>
          </div>
        </div>
      </div>

      {/* Station Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {stations.map(station => (
          <button
            key={station}
            onClick={() => setSelectedStation(station)}
            className={`
              px-6 py-3 rounded-lg font-semibold capitalize whitespace-nowrap
              ${selectedStation === station
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }
            `}
          >
            {station !== 'all' && getStationIcon(station)} {station}
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredOrders.map(order => {
          const age = getOrderAge(order.orderTime);
          const isLate = age > 15;

          return (
            <div
              key={order.orderId}
              className={`
                rounded-xl p-6 border-2 transition-all
                ${getPriorityColor(order.priority, age)}
                ${isLate ? 'ring-4 ring-red-500 animate-pulse' : ''}
              `}
            >
              {/* Order Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Table {order.tableNumber}</h3>
                  <p className="text-sm text-gray-600">{order.orderNumber}</p>
                  <p className="text-xs text-gray-500">Server: {order.server}</p>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status.toUpperCase()}
                  </div>
                  {order.priority === 'rush' && (
                    <div className="mt-2 px-3 py-1 bg-red-600 text-white rounded-full text-xs font-semibold">
                      RUSH
                    </div>
                  )}
                </div>
              </div>

              {/* Timer */}
              <div className="mb-4 p-3 bg-gray-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-300">Time:</span>
                  </div>
                  <span className={`text-2xl font-bold ${isLate ? 'text-red-500' : 'text-gray-100'}`}>
                    {age} min
                  </span>
                </div>
                {order.status === 'preparing' && (
                  <div className="mt-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">
                      Ready in ~{Math.max(0, Math.floor((order.estimatedCompletionTime.getTime() - Date.now()) / 60000))} min
                    </span>
                  </div>
                )}
              </div>

              {/* Items */}
              <div className="space-y-3 mb-4">
                {order.items
                  .filter(item => selectedStation === 'all' || item.station === selectedStation)
                  .map(item => (
                    <div key={item.id} className="bg-white bg-opacity-80 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-gray-900 flex items-center gap-2">
                          {getStationIcon(item.station)} {item.itemName}
                        </span>
                        <span className="text-xl font-bold text-gray-900">×{item.quantity}</span>
                      </div>
                      {item.specialInstructions && (
                        <div className="mt-2 p-2 bg-yellow-100 rounded text-sm text-gray-700 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                          <span className="font-medium">{item.specialInstructions}</span>
                        </div>
                      )}
                      {item.fireTime && (
                        <div className="mt-2 text-xs text-orange-600 flex items-center gap-1 font-medium">
                          <Flame className="w-4 h-4" />
                          Fire in {item.fireTime} min (delay cooking)
                        </div>
                      )}
                      <div className="mt-1 text-xs text-gray-500">
                        Prep time: {item.prepTime} min • Station: {item.station}
                      </div>
                    </div>
                  ))}
              </div>

              {/* Actions */}
              {order.status !== 'ready' && (
                <button
                  onClick={() => markOrderReady(order.orderId)}
                  className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Mark Ready
                </button>
              )}
              {order.status === 'ready' && (
                <div className="w-full py-3 bg-green-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Ready for Service
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <ChefHat className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-2xl text-gray-400">No orders for this station</p>
        </div>
      )}
    </div>
  );
}

