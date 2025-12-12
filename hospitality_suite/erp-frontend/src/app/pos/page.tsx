'use client';

/**
 * POS System - Integrated from standalone app
 * Connects to Frappe Item DocType for menu items
 * Creates orders that route to Kitchen Display
 * NOW WITH ROOM CHARGING! 🏨
 */

import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, CreditCard, User, X, Plus, Minus, Trash2, Home } from 'lucide-react';
import { RoomChargeModal } from '@/components/payments/RoomChargeModal';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image?: string;
  item_code?: string;
}

interface CartItem extends MenuItem {
  quantity: number;
  notes?: string;
}

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash' | 'room'>('card');
  const [showRoomCharge, setShowRoomCharge] = useState(false);

  useEffect(() => {
    // TODO: Fetch from Frappe Item DocType
    // For now, mock data
    const mockItems: MenuItem[] = [
      { id: '1', name: 'Bowling - 1 Game', category: 'Activities', price: 20, image: '/images/bowling.jpg' },
      { id: '2', name: 'Bowling Shoes', category: 'Activities', price: 5, image: '/images/shoes.jpg' },
      { id: '3', name: 'Large Pizza', category: 'Food', price: 18, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=256&h=256&fit=crop' },
      { id: '4', name: 'Chicken Wings', category: 'Food', price: 12, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=256&h=256&fit=crop' },
      { id: '5', name: 'Nachos', category: 'Food', price: 8, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=256&h=256&fit=crop' },
      { id: '6', name: 'Soda', category: 'Drinks', price: 3, image: '/images/soda.jpg' },
      { id: '7', name: 'Water', category: 'Drinks', price: 2, image: '/images/water.jpg' },
      { id: '8', name: 'Energy Drink', category: 'Drinks', price: 4, image: '/images/energy-drink.jpg' },
      { id: '9', name: 'Arcade Card - $10', category: 'GameCards', price: 10, image: '/images/gamecard.jpg' },
      { id: '10', name: 'Laser Tag - 1 Game', category: 'Activities', price: 15, image: '/images/lasertag.jpg' },
    ];
    setMenuItems(mockItems);
  }, []);

  const categories = ['All', ...Array.from(new Set(menuItems.map(item => item.category)))];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    const existingItem = cart.find(ci => ci.id === item.id);
    if (existingItem) {
      setCart(cart.map(ci => 
        ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleCheckout = async () => {
    // TODO: Create order in Frappe
    // POST /api/resource/Sales Order
    console.log('Creating order:', {
      customer: customerName || 'Walk-in Customer',
      items: cart,
      subtotal,
      tax,
      total
    });

    // TODO: Send to Kitchen Display System
    // INSERT into restaurant_orders table
    
    // Clear cart
    setCart([]);
    setCustomerName('');
    setShowCheckout(false);
    alert('Order placed successfully!');
  };

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* Left Side - Menu */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200">
              <User size={20} />
              {customerName || 'Walk-in'}
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map(item => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-white rounded-lg p-4 hover:shadow-lg transition-shadow text-left group"
              >
                {item.image && (
                  <div className="aspect-square bg-gray-200 rounded-lg mb-3 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3C/svg%3E';
                      }}
                    />
                  </div>
                )}
                <h3 className="font-medium text-gray-900 mb-1 line-clamp-2">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                <p className="text-lg font-bold text-purple-600">${item.price.toFixed(2)}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Cart */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
        {/* Cart Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShoppingCart size={24} />
              Current Order
            </h2>
            <span className="text-sm text-gray-500">{cart.length} items</span>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <ShoppingCart size={48} className="mx-auto mb-4 opacity-50" />
              <p>No items in cart</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-lg bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-lg bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <span className="font-bold text-purple-600">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <>
            <div className="border-t border-gray-200 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax (8%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                <span>Total</span>
                <span className="text-purple-600">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <CreditCard size={20} />
                Checkout ${total.toFixed(2)}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Complete Order</h3>
              <button
                onClick={() => setShowCheckout(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customer Name (Optional)
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Walk-in Customer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold border-t border-gray-300 pt-2 mt-2">
                  <span>Total</span>
                  <span className="text-purple-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center space-y-1 ${
                    paymentMethod === 'card'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <CreditCard className={`w-6 h-6 ${paymentMethod === 'card' ? 'text-purple-600' : 'text-gray-600'}`} />
                  <span className="text-sm font-medium">Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center space-y-1 ${
                    paymentMethod === 'cash'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <User className={`w-6 h-6 ${paymentMethod === 'cash' ? 'text-purple-600' : 'text-gray-600'}`} />
                  <span className="text-sm font-medium">Cash</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('room')}
                  className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center space-y-1 ${
                    paymentMethod === 'room'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Home className={`w-6 h-6 ${paymentMethod === 'room' ? 'text-purple-600' : 'text-gray-600'}`} />
                  <span className="text-sm font-medium">Room</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {paymentMethod === 'room' ? (
                <button
                  onClick={() => {
                    setShowCheckout(false);
                    setShowRoomCharge(true);
                  }}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all flex items-center justify-center space-x-2"
                >
                  <Home size={20} />
                  <span>Charge to Room</span>
                </button>
              ) : (
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
                >
                  Complete Order
                </button>
              )}
              <button
                onClick={() => setShowCheckout(false)}
                className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Room Charge Modal */}
      {showRoomCharge && (
        <RoomChargeModal
          amount={total}
          description={`POS Order - ${cart.length} items`}
          itemType={cart.some(item => item.category === 'Drinks') ? 'Beverage' : 'Food'}
          department="Restaurant"
          sourceSystem="POS"
          sourceTransactionId={`POS-${Date.now()}`}
          onSuccess={(folioId) => {
            console.log('Room charged successfully! Folio:', folioId);
            setShowRoomCharge(false);
            handleCheckout(); // Complete the order
          }}
          onCancel={() => {
            setShowRoomCharge(false);
            setShowCheckout(true); // Go back to checkout
          }}
        />
      )}
    </div>
  );
}
