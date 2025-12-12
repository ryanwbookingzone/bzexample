'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, User, X, Plus, Minus, Trash2, ShoppingCart, CreditCard, DollarSign, Smartphone } from 'lucide-react';
import { posApi, customersApi } from '@/lib/frappe-client';

interface Item {
  name: string;
  item_name: string;
  item_code: string;
  category: string;
  price: number;
  image: string;
  description?: string;
}

interface OrderItem extends Item {
  quantity: number;
}

interface Customer {
  name: string;
  customer_name: string;
  email_id?: string;
  mobile_no?: string;
}

export default function ModernPOS() {
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [customerResults, setCustomerResults] = useState<Customer[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All Items', icon: '🛒' },
    { id: 'activities', name: 'Activities', icon: '🎯' },
    { id: 'food', name: 'Food & Drinks', icon: '🍕' },
    { id: 'merchandise', name: 'Merchandise', icon: '🛍️' },
  ];

  // Load items on mount
  useEffect(() => {
    loadItems();
  }, []);

  // Filter items when category or search term changes
  useEffect(() => {
    filterItems();
  }, [selectedCategory, searchTerm, items]);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await posApi.getItems();
      setItems(data || []);
    } catch (error) {
      console.error('Error loading items:', error);
      // Use fallback data for demo
      setItems(getFallbackItems());
    } finally {
      setLoading(false);
    }
  };

  const filterItems = () => {
    let filtered = items;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => 
        item.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.item_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const searchCustomers = async (query: string) => {
    if (!query || query.length < 2) {
      setCustomerResults([]);
      return;
    }

    try {
      const results = await customersApi.searchCustomers(query);
      setCustomerResults(results || []);
    } catch (error) {
      console.error('Error searching customers:', error);
      setCustomerResults([]);
    }
  };

  const handleAddItem = useCallback((item: Item) => {
    setCurrentOrder(prev => {
      const existing = prev.find(i => i.item_code === item.item_code);
      if (existing) {
        return prev.map(i =>
          i.item_code === item.item_code
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = (itemCode: string, delta: number) => {
    setCurrentOrder(prev =>
      prev
        .map(item =>
          item.item_code === itemCode
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemCode: string) => {
    setCurrentOrder(prev => prev.filter(item => item.item_code !== itemCode));
  };

  const calculateSubtotal = () => {
    return currentOrder.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.08;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleCheckout = async () => {
    if (currentOrder.length === 0) return;

    try {
      setIsProcessing(true);

      // Create order in Frappe
      const orderData = {
        items: currentOrder.map(item => ({
          id: item.item_code,
          item_code: item.item_code,
          quantity: item.quantity,
          price: item.price,
        })),
        customer: selectedCustomer?.name || 'Walk-In Customer',
      };

      const result = await posApi.createOrder(
        orderData.items,
        orderData.customer
      );

      if (result.success) {
        // Process payment
        await posApi.processPayment(
          result.order_id,
          'cash',
          calculateTotal(),
          selectedCustomer?.customer_name
        );

        // Clear order
        setCurrentOrder([]);
        setSelectedCustomer(null);
        
        alert(`Order ${result.order_id} completed successfully!`);
      } else {
        alert('Failed to create order: ' + result.error);
      }
    } catch (error) {
      console.error('Error processing order:', error);
      alert('Error processing order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex bg-gray-50 -m-6">
      {/* Left Side - Items Grid */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Search and Filters */}
        <div className="p-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            {/* Customer Selection */}
            <button
              onClick={() => setShowCustomerSearch(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                selectedCustomer
                  ? 'border-purple-300 bg-purple-50 text-purple-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">
                {selectedCustomer ? selectedCustomer.customer_name : 'Select Customer'}
              </span>
            </button>

            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{category.icon}</span>
                <span className="text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredItems.map(item => (
                <div
                  key={item.item_code}
                  onClick={() => handleAddItem(item)}
                  className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
                >
                  <img
                    src={item.image || '/placeholder-image.png'}
                    alt={item.item_name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3">
                    <h3 className="font-medium text-gray-800 text-sm mb-1 truncate">
                      {item.item_name}
                    </h3>
                    <p className="text-purple-600 font-semibold">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Order Panel */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
        {/* Order Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Current Order</h2>
            {currentOrder.length > 0 && (
              <button
                onClick={() => setCurrentOrder([])}
                className="text-sm text-gray-500 hover:text-red-600 flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
          {selectedCustomer && (
            <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
              <User className="w-4 h-4 text-gray-400" />
              <span>{selectedCustomer.customer_name}</span>
            </div>
          )}
        </div>

        {/* Order Items */}
        <div className="flex-1 overflow-y-auto p-3">
          {currentOrder.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <ShoppingCart className="w-16 h-16 mb-3" />
              <p className="font-medium text-gray-500">No items in order</p>
              <p className="text-sm mt-1">Select items to get started</p>
            </div>
          ) : (
            <div className="space-y-2">
              {currentOrder.map(item => (
                <div
                  key={item.item_code}
                  className="bg-gray-50 border border-gray-200 rounded-xl p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image || '/placeholder-image.png'}
                      alt={item.item_name}
                      className="w-14 h-14 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-gray-800 text-sm truncate">
                          {item.item_name}
                        </h3>
                        <button
                          onClick={() => handleRemoveItem(item.item_code)}
                          className="text-gray-400 hover:text-red-500 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center">
                          <button
                            onClick={() => handleUpdateQuantity(item.item_code, -1)}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="mx-2 font-medium text-gray-800 w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.item_code, 1)}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-purple-600 font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-800">${calculateSubtotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (8%)</span>
              <span className="text-gray-800">${calculateTax().toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <div className="flex justify-between font-medium">
                <span className="text-gray-800">Total</span>
                <span className="text-purple-600 text-lg">${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <button className="flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-purple-300 transition-all">
              <CreditCard className="w-5 h-5 text-purple-500" />
              <span className="text-xs font-medium text-gray-700">Card</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-purple-300 transition-all">
              <DollarSign className="w-5 h-5 text-green-500" />
              <span className="text-xs font-medium text-gray-700">Cash</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 hover:border-purple-300 transition-all">
              <Smartphone className="w-5 h-5 text-blue-500" />
              <span className="text-xs font-medium text-gray-700">Mobile</span>
            </button>
          </div>

          <button
            onClick={handleCheckout}
            disabled={currentOrder.length === 0 || isProcessing}
            className="w-full py-3 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                Complete Payment
              </>
            )}
          </button>
        </div>
      </div>

      {/* Customer Search Modal */}
      {showCustomerSearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Select Customer</h3>
              <button
                onClick={() => setShowCustomerSearch(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, email, or phone..."
                value={customerSearchQuery}
                onChange={(e) => {
                  setCustomerSearchQuery(e.target.value);
                  searchCustomers(e.target.value);
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoFocus
              />
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {customerResults.map(customer => (
                <button
                  key={customer.name}
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setShowCustomerSearch(false);
                    setCustomerSearchQuery('');
                  }}
                  className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-800">{customer.customer_name}</div>
                  {customer.email_id && (
                    <div className="text-sm text-gray-500">{customer.email_id}</div>
                  )}
                  {customer.mobile_no && (
                    <div className="text-sm text-gray-500">{customer.mobile_no}</div>
                  )}
                </button>
              ))}
              {customerSearchQuery.length >= 2 && customerResults.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No customers found
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Fallback items for demo/offline mode
function getFallbackItems(): Item[] {
  return [
    {
      name: 'item-1',
      item_name: 'Bowling Lane (1 Hour)',
      item_code: 'BOWL-001',
      category: 'activities',
      price: 25,
      image: 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'item-2',
      item_name: 'Arcade Card (100 Credits)',
      item_code: 'ARC-001',
      category: 'activities',
      price: 20,
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'item-3',
      item_name: 'Large Pizza',
      item_code: 'FOOD-001',
      category: 'food',
      price: 18,
      image: 'https://images.pexels.com/photos/2714722/pexels-photo-2714722.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'item-4',
      item_name: 'Classic Burger',
      item_code: 'FOOD-002',
      category: 'food',
      price: 12,
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      name: 'item-5',
      item_name: 'T-Shirt',
      item_code: 'MERCH-001',
      category: 'merchandise',
      price: 22,
      image: 'https://images.pexels.com/photos/5698851/pexels-photo-5698851.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];
}

