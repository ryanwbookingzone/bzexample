'use client';

import { useState, useMemo } from 'react';
import { 
  ShoppingCart, Plus, Minus, X, Search, User, Calendar,
  CreditCard, DollarSign, Package, Ticket, Gift, Clock,
  Users, Percent, Tag, Trash2, Save, Printer, Home,
  Coffee, Utensils, GamepadIcon, PartyPopper, ArrowLeft,
  Check, AlertCircle, Edit2, Star, Heart, ChevronRight
} from 'lucide-react';
import { Button } from '@/shared/components/ui';
import toast from 'react-hot-toast';
import Image from 'next/image';

// Types
interface Modifier {
  id: string;
  name: string;
  price: number;
  type: 'size' | 'topping' | 'extra' | 'option';
  options?: string[];
}

interface CartItem {
  id: string;
  productId: string;
  type: 'product' | 'booking' | 'event' | 'service';
  name: string;
  price: number;
  quantity: number;
  category?: string;
  image?: string;
  modifiers?: SelectedModifier[];
  notes?: string;
  date?: string;
  time?: string;
  duration?: number;
  guests?: number;
}

interface SelectedModifier {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: 'food' | 'beverage' | 'arcade' | 'retail' | 'booking' | 'event';
  image?: string;
  inStock: boolean;
  description?: string;
  modifiers?: Modifier[];
  requiresDate?: boolean;
  requiresTime?: boolean;
  duration?: number;
}

interface Customer {
  id?: string;
  name: string;
  email?: string;
  phone?: string;
  membershipLevel?: 'platinum' | 'gold' | 'silver';
  points?: number;
}

// Sample products with images
const sampleProducts: Product[] = [
  // Food
  { 
    id: 'f1', 
    name: 'Pizza (Large)', 
    price: 18.99, 
    category: 'food', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=256&h=256&fit=crop',
    description: 'Delicious hand-tossed pizza with your choice of toppings',
    modifiers: [
      { id: 'm1', name: 'Slice', price: 0, type: 'size' },
      { id: 'm2', name: 'Whole', price: 0, type: 'size' },
      { id: 'm3', name: 'Extra Cheese', price: 1.50, type: 'topping' },
      { id: 'm4', name: 'Pepperoni', price: 2.00, type: 'topping' },
      { id: 'm5', name: 'Sausage', price: 2.00, type: 'topping' },
      { id: 'm6', name: 'Mushrooms', price: 1.50, type: 'topping' },
      { id: 'm7', name: 'Jalapeños', price: 1.00, type: 'topping' },
    ]
  },
  { 
    id: 'f2', 
    name: 'Wings (12pc)', 
    price: 14.99, 
    category: 'food', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=256&h=256&fit=crop',
    description: 'Crispy chicken wings with your choice of sauce',
    modifiers: [
      { id: 'w1', name: 'Buffalo', price: 0, type: 'option' },
      { id: 'w2', name: 'BBQ', price: 0, type: 'option' },
      { id: 'w3', name: 'Honey Garlic', price: 0, type: 'option' },
      { id: 'w4', name: 'Extra Sauce', price: 1.00, type: 'extra' },
    ]
  },
  { id: 'f3', name: 'Nachos', price: 9.99, category: 'food', inStock: true, image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=256&h=256&fit=crop' },
  { id: 'f4', name: 'Burger & Fries', price: 12.99, category: 'food', inStock: true },
  { id: 'f5', name: 'Hot Dog', price: 6.99, category: 'food', inStock: true },
  { id: 'f6', name: 'Popcorn', price: 5.99, category: 'food', inStock: true },
  
  // Beverages
  { 
    id: 'b1', 
    name: 'Soda', 
    price: 2.99, 
    category: 'beverage', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=256&h=256&fit=crop',
    modifiers: [
      { id: 's1', name: 'Small', price: 0, type: 'size' },
      { id: 's2', name: 'Medium', price: 0.50, type: 'size' },
      { id: 's3', name: 'Large', price: 1.00, type: 'size' },
    ]
  },
  { id: 'b2', name: 'Water', price: 1.99, category: 'beverage', inStock: true, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=256&h=256&fit=crop' },
  { id: 'b3', name: 'Energy Drink', price: 3.99, category: 'beverage', inStock: true, image: 'https://images.unsplash.com/photo-1622543925917-763c34f96b58?w=256&h=256&fit=crop' },
  { id: 'b4', name: 'Beer', price: 5.99, category: 'beverage', inStock: true },
  { id: 'b5', name: 'Cocktail', price: 8.99, category: 'beverage', inStock: true },
  
  // Arcade/Activities
  { id: 'a1', name: 'Bowling (1 Hour)', price: 25.00, category: 'arcade', inStock: true, duration: 60 },
  { id: 'a2', name: 'Laser Tag Game', price: 12.00, category: 'arcade', inStock: true, duration: 20 },
  { id: 'a3', name: 'Arcade Card ($20)', price: 20.00, category: 'arcade', inStock: true },
  { id: 'a4', name: 'Mini Golf', price: 10.00, category: 'arcade', inStock: true, duration: 45 },
  { id: 'a5', name: 'VR Experience', price: 15.00, category: 'arcade', inStock: true, duration: 30 },
  
  // Bookings
  { 
    id: 'bk1', 
    name: 'Lane Rental (2hr)', 
    price: 50.00, 
    category: 'booking', 
    inStock: true,
    requiresDate: true,
    requiresTime: true,
    duration: 120,
    description: 'Reserve a bowling lane for 2 hours'
  },
  { 
    id: 'bk2', 
    name: 'Party Room (3hr)', 
    price: 150.00, 
    category: 'booking', 
    inStock: true,
    requiresDate: true,
    requiresTime: true,
    duration: 180,
    description: 'Private party room rental with decorations'
  },
  { 
    id: 'bk3', 
    name: 'VIP Table', 
    price: 100.00, 
    category: 'booking', 
    inStock: true,
    requiresDate: true,
    requiresTime: true,
    duration: 120
  },
  
  // Events
  { 
    id: 'e1', 
    name: 'Birthday Package', 
    price: 299.00, 
    category: 'event', 
    inStock: true,
    requiresDate: true,
    requiresTime: true,
    description: 'Complete birthday party package for up to 20 guests',
    modifiers: [
      { id: 'e1m1', name: 'Balloons', price: 25.00, type: 'extra' },
      { id: 'e1m2', name: 'Cake', price: 40.00, type: 'extra' },
      { id: 'e1m3', name: 'Party Favors', price: 50.00, type: 'extra' },
    ]
  },
  { 
    id: 'e2', 
    name: 'Corporate Event', 
    price: 999.00, 
    category: 'event', 
    inStock: true,
    requiresDate: true,
    requiresTime: true,
    description: 'Corporate event package with catering and activities'
  },
  { 
    id: 'e3', 
    name: 'Team Building', 
    price: 499.00, 
    category: 'event', 
    inStock: true,
    requiresDate: true,
    requiresTime: true,
    description: 'Team building activities and games'
  },
];

const categoryIcons = {
  food: Utensils,
  beverage: Coffee,
  arcade: GamepadIcon,
  retail: Package,
  booking: Calendar,
  event: PartyPopper,
};

const categoryColors = {
  food: 'bg-orange-100 text-orange-700 border-orange-300 hover:bg-orange-200',
  beverage: 'bg-blue-100 text-blue-700 border-blue-300 hover:bg-blue-200',
  arcade: 'bg-purple-100 text-purple-700 border-purple-300 hover:bg-purple-200',
  retail: 'bg-green-100 text-green-700 border-green-300 hover:bg-green-200',
  booking: 'bg-indigo-100 text-indigo-700 border-indigo-300 hover:bg-indigo-200',
  event: 'bg-pink-100 text-pink-700 border-pink-300 hover:bg-pink-200',
};

// Time slots for bookings
const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

export default function UnifiedPOSPage() {
  // State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'other'>('card');
  const [discount, setDiscount] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  
  // Product customization modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);
  const [productNotes, setProductNotes] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  
  // Edit cart item
  const [editingItem, setEditingItem] = useState<CartItem | null>(null);
  
  // Venue/Lane selection
  const [showVenueSelector, setShowVenueSelector] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<string>('');
  const [pendingProduct, setPendingProduct] = useState<Product | null>(null);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return sampleProducts.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch && product.inStock;
    });
  }, [selectedCategory, searchTerm]);

  // Cart calculations
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const modifiersTotal = item.modifiers?.reduce((mSum, mod) => mSum + mod.price * (mod.quantity || 1), 0) || 0;
      return sum + ((item.price + modifiersTotal) * item.quantity);
    }, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    return (subtotal * discount) / 100;
  }, [subtotal, discount]);

  const tax = useMemo(() => {
    return (subtotal - discountAmount) * 0.08;
  }, [subtotal, discountAmount]);

  const total = useMemo(() => {
    return subtotal - discountAmount + tax;
  }, [subtotal, discountAmount, tax]);

  // Check if product needs venue selection
  const needsVenueSelection = (product: Product): boolean => {
    return product.category === 'booking' || 
           product.name.toLowerCase().includes('lane') ||
           product.name.toLowerCase().includes('room') ||
           product.name.toLowerCase().includes('table');
  };

  // Open product modal
  const openProductModal = (product: Product, skipVenueSelection = false) => {
    // If booking/venue item and not editing, show venue selector first
    if (needsVenueSelection(product) && !skipVenueSelection && !editingItem) {
      setPendingProduct(product);
      setShowVenueSelector(true);
      return;
    }
    
    setSelectedProduct(product);
    setSelectedModifiers([]);
    setProductNotes('');
    setProductQuantity(1);
    setSelectedDate('');
    setSelectedTime('');
    setGuestCount(1);
    setEditingItem(null);
    setShowProductModal(true);
  };
  
  // After venue selected, open product modal
  const handleVenueSelected = (venueName: string) => {
    setSelectedVenue(venueName);
    setShowVenueSelector(false);
    if (pendingProduct) {
      setSelectedProduct(pendingProduct);
      setProductNotes(`Selected: ${venueName}`);
      setShowProductModal(true);
      setPendingProduct(null);
    }
  };

  // Edit cart item
  const editCartItem = (item: CartItem) => {
    const product = sampleProducts.find(p => p.id === item.productId);
    if (!product) return;
    
    setSelectedProduct(product);
    setSelectedModifiers(item.modifiers || []);
    setProductNotes(item.notes || '');
    setProductQuantity(item.quantity);
    setSelectedDate(item.date || '');
    setSelectedTime(item.time || '');
    setGuestCount(item.guests || 1);
    setEditingItem(item);
    setShowProductModal(true);
  };

  // Toggle modifier
  const toggleModifier = (modifier: Modifier) => {
    const exists = selectedModifiers.find(m => m.id === modifier.id);
    
    if (modifier.type === 'size' || modifier.type === 'option') {
      // Radio button behavior - only one can be selected
      const othersOfSameType = selectedModifiers.filter(m => {
        const originalMod = selectedProduct?.modifiers?.find(om => om.id === m.id);
        return originalMod?.type !== modifier.type;
      });
      setSelectedModifiers([...othersOfSameType, { id: modifier.id, name: modifier.name, price: modifier.price }]);
    } else {
      // Checkbox behavior - multiple can be selected
      if (exists) {
        setSelectedModifiers(selectedModifiers.filter(m => m.id !== modifier.id));
      } else {
        setSelectedModifiers([...selectedModifiers, { id: modifier.id, name: modifier.name, price: modifier.price, quantity: 1 }]);
      }
    }
  };

  // Add to cart from modal
  const addToCartFromModal = () => {
    if (!selectedProduct) return;
    
    // Validation for bookings/events
    if (selectedProduct.requiresDate && !selectedDate) {
      toast.error('Please select a date');
      return;
    }
    if (selectedProduct.requiresTime && !selectedTime) {
      toast.error('Please select a time');
      return;
    }

    const newItem: CartItem = {
      id: editingItem?.id || `${selectedProduct.id}-${Date.now()}`,
      productId: selectedProduct.id,
      type: selectedProduct.category === 'booking' ? 'booking' : 
            selectedProduct.category === 'event' ? 'event' : 'product',
      name: selectedProduct.name,
      price: selectedProduct.price,
      quantity: productQuantity,
      category: selectedProduct.category,
      image: selectedProduct.image,
      modifiers: selectedModifiers,
      notes: productNotes,
      date: selectedDate,
      time: selectedTime,
      duration: selectedProduct.duration,
      guests: guestCount,
    };

    if (editingItem) {
      // Update existing item
      setCart(cart.map(item => item.id === editingItem.id ? newItem : item));
      toast.success('Item updated');
    } else {
      // Add new item
      setCart([...cart, newItem]);
      toast.success(`Added ${selectedProduct.name}`);
    }

    setShowProductModal(false);
  };

  // Quick add (no customization needed)
  const quickAddToCart = (product: Product) => {
    // If product has modifiers or requires date/time, show modal
    if (product.modifiers?.length || product.requiresDate || product.requiresTime) {
      openProductModal(product);
      return;
    }

    const existingItem = cart.find(item => item.productId === product.id && !item.modifiers?.length);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === existingItem.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${Date.now()}`,
        productId: product.id,
        type: product.category === 'booking' ? 'booking' : 
              product.category === 'event' ? 'event' : 'product',
        name: product.name,
        price: product.price,
        quantity: 1,
        category: product.category,
        image: product.image,
      };
      setCart([...cart, newItem]);
    }
    
    toast.success(`Added ${product.name}`);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === itemId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
    toast.success('Item removed');
  };

  const clearCart = () => {
    setCart([]);
    setCustomer(null);
    setDiscount(0);
    toast.success('Cart cleared');
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }
    setShowCheckout(true);
  };

  const completeTransaction = () => {
    toast.success(`Payment of $${total.toFixed(2)} processed successfully!`, {
      duration: 3000,
      icon: '✅',
    });
    
    setTimeout(() => {
      toast.success('Receipt printed', { icon: '🖨️' });
    }, 500);
    
    setCart([]);
    setCustomer(null);
    setDiscount(0);
    setShowCheckout(false);
  };

  const categories = [
    { id: 'all', name: 'All', icon: Home },
    { id: 'food', name: 'Food', icon: Utensils },
    { id: 'beverage', name: 'Drinks', icon: Coffee },
    { id: 'arcade', name: 'Games', icon: GamepadIcon },
    { id: 'booking', name: 'Bookings', icon: Calendar },
    { id: 'event', name: 'Events', icon: PartyPopper },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-7 h-7" />
            <h1 className="text-2xl font-bold">Unified POS</h1>
          </div>
          
          {customer ? (
            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-lg">
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">{customer.name}</span>
              {customer.membershipLevel && (
                <span className={`text-xs px-2 py-0.5 rounded font-semibold ${
                  customer.membershipLevel === 'platinum' ? 'bg-purple-200 text-purple-900' :
                  customer.membershipLevel === 'gold' ? 'bg-yellow-200 text-yellow-900' :
                  'bg-gray-200 text-gray-900'
                }`}>
                  {customer.membershipLevel.toUpperCase()}
                </span>
              )}
              {customer.points && (
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded">{customer.points} pts</span>
              )}
              <button 
                onClick={() => setCustomer(null)}
                className="ml-2 hover:bg-white/20 rounded p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowCustomerModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-lg hover:bg-white/30 transition-colors"
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">Add Customer</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{new Date().toLocaleTimeString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Products Grid */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Category Tabs */}
          <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map(cat => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white border-b border-gray-200 px-4 py-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products, bookings, events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-auto bg-gray-50 p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredProducts.map(product => {
                const Icon = categoryIcons[product.category];
                return (
                  <button
                    key={product.id}
                    onClick={() => openProductModal(product)}
                    className={`relative p-4 rounded-xl border-2 transition-all hover:shadow-xl hover:scale-105 group ${categoryColors[product.category]}`}
                  >
                    {product.image && (
                      <div className="w-full h-24 mb-3 rounded-lg overflow-hidden bg-white">
                        <Image 
                          src={product.image} 
                          alt={product.name}
                          width={200}
                          height={96}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    {!product.image && (
                      <div className="flex justify-center mb-3">
                        <Icon className="w-12 h-12" />
                      </div>
                    )}
                    <div className="text-center">
                      <div className="font-semibold text-sm mb-1 line-clamp-2">{product.name}</div>
                      <div className="text-xl font-bold">${product.price.toFixed(2)}</div>
                      {product.duration && (
                        <div className="text-xs mt-1 opacity-75">{product.duration} min</div>
                      )}
                    </div>
                    {product.modifiers && product.modifiers.length > 0 && (
                      <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                        <Star className="w-3 h-3 text-yellow-500" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Cart & Checkout */}
        <div className="w-96 bg-white border-l border-gray-200 flex flex-col shadow-xl">
          {/* Cart Header */}
          <div className="px-4 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-gray-50 to-white">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-indigo-600" />
              Current Order
            </h2>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1 hover:bg-red-50 px-2 py-1 rounded"
              >
                <Trash2 className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-auto p-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <ShoppingCart className="w-20 h-20 mb-4 opacity-20" />
                <p className="text-sm font-medium">Cart is empty</p>
                <p className="text-xs mt-1">Add items to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(item => {
                  const modifiersTotal = item.modifiers?.reduce((sum, mod) => sum + mod.price * (mod.quantity || 1), 0) || 0;
                  const itemTotal = (item.price + modifiersTotal) * item.quantity;
                  
                  return (
                    <div key={item.id} className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-3 border-2 border-gray-200 hover:border-indigo-300 transition-all shadow-sm">
                      <div className="flex gap-3 mb-2">
                        {item.image && (
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                            <Image 
                              src={item.image} 
                              alt={item.name}
                              width={64}
                              height={64}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="font-semibold text-sm text-gray-900">{item.name}</div>
                              <div className="text-xs text-gray-500 mt-0.5 capitalize">{item.category}</div>
                            </div>
                            <div className="flex gap-1">
                              <button
                                onClick={() => editCartItem(item)}
                                className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"
                                title="Edit"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-600 hover:bg-red-50 p-1 rounded"
                                title="Remove"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          
                          {/* Modifiers */}
                          {item.modifiers && item.modifiers.length > 0 && (
                            <div className="mt-1 text-xs text-gray-600 space-y-0.5">
                              {item.modifiers.map(mod => (
                                <div key={mod.id} className="flex items-center gap-1">
                                  <ChevronRight className="w-3 h-3" />
                                  <span>{mod.name}</span>
                                  {mod.price > 0 && <span className="text-green-600">+${mod.price.toFixed(2)}</span>}
                                </div>
                              ))}
                            </div>
                          )}
                          
                          {/* Date/Time */}
                          {(item.date || item.time) && (
                            <div className="mt-1 text-xs text-indigo-600 flex items-center gap-2">
                              {item.date && <span>📅 {item.date}</span>}
                              {item.time && <span>🕐 {item.time}</span>}
                            </div>
                          )}
                          
                          {/* Notes */}
                          {item.notes && (
                            <div className="mt-1 text-xs text-gray-600 italic">
                              "{item.notes}"
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg bg-white border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 hover:border-indigo-400 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-bold text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg bg-white border-2 border-gray-300 flex items-center justify-center hover:bg-gray-50 hover:border-indigo-400 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-lg font-bold text-indigo-600">
                          ${itemTotal.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Cart Summary */}
          {cart.length > 0 && (
            <div className="border-t border-gray-200 p-4 space-y-3 bg-gradient-to-br from-gray-50 to-white">
              {/* Discount */}
              <div className="flex items-center gap-2">
                <Percent className="w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  placeholder="Discount %"
                  value={discount || ''}
                  onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                  min="0"
                  max="100"
                />
              </div>

              {/* Totals */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({discount}%):</span>
                    <span className="font-medium">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%):</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-2xl font-bold text-gray-900 pt-2 border-t-2 border-gray-200">
                  <span>Total:</span>
                  <span className="text-indigo-600">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="flex gap-2">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`flex-1 py-2.5 rounded-lg border-2 font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  Card
                </button>
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`flex-1 py-2.5 rounded-lg border-2 font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  Cash
                </button>
                <button
                  onClick={() => setPaymentMethod('other')}
                  className={`flex-1 py-2.5 rounded-lg border-2 font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                    paymentMethod === 'other'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Gift className="w-4 h-4" />
                  Other
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => toast('Order saved')}
                  className="flex-1 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"
                >
                  <Save className="w-4 h-4" />
                  Hold
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:from-indigo-700 hover:to-purple-700 flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
                >
                  <Check className="w-5 h-5" />
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Customization Modal */}
      {showProductModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div>
                <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                <p className="text-sm opacity-90 mt-1">${selectedProduct.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => setShowProductModal(false)}
                className="hover:bg-white/20 rounded-full p-2 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Product Image */}
              {selectedProduct.image && (
                <div className="w-full h-48 rounded-xl overflow-hidden bg-gray-100">
                  <Image 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    width={600}
                    height={192}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}

              {/* Description */}
              {selectedProduct.description && (
                <p className="text-gray-600">{selectedProduct.description}</p>
              )}

              {/* Modifiers */}
              {selectedProduct.modifiers && selectedProduct.modifiers.length > 0 && (
                <div className="space-y-3">
                  {/* Group modifiers by type */}
                  {['size', 'option', 'topping', 'extra'].map(type => {
                    const modifiersOfType = selectedProduct.modifiers?.filter(m => m.type === type);
                    if (!modifiersOfType || modifiersOfType.length === 0) return null;

                    const isRadio = type === 'size' || type === 'option';
                    
                    return (
                      <div key={type}>
                        <h3 className="font-semibold text-gray-900 mb-2 capitalize">
                          {type === 'topping' ? 'Toppings' : type}
                        </h3>
                        <div className="space-y-2">
                          {modifiersOfType.map(modifier => {
                            const isSelected = selectedModifiers.some(m => m.id === modifier.id);
                            return (
                              <button
                                key={modifier.id}
                                onClick={() => toggleModifier(modifier)}
                                className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                                  isSelected
                                    ? 'border-indigo-600 bg-indigo-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className={`w-5 h-5 rounded-${isRadio ? 'full' : 'md'} border-2 flex items-center justify-center ${
                                    isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'
                                  }`}>
                                    {isSelected && <Check className="w-3 h-3 text-white" />}
                                  </div>
                                  <span className="font-medium text-gray-900">{modifier.name}</span>
                                </div>
                                {modifier.price > 0 && (
                                  <span className="text-green-600 font-semibold">+${modifier.price.toFixed(2)}</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Date/Time for Bookings */}
              {(selectedProduct.requiresDate || selectedProduct.requiresTime) && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Schedule</h3>
                  
                  {selectedProduct.requiresDate && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Date</label>
                      {/* Dual Month Calendar */}
                      <div className="grid grid-cols-2 gap-4">
                        {[0, 1].map((monthOffset) => {
                          const targetDate = new Date();
                          targetDate.setMonth(targetDate.getMonth() + monthOffset);
                          const year = targetDate.getFullYear();
                          const month = targetDate.getMonth();
                          const monthName = targetDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                          
                          const firstDay = new Date(year, month, 1);
                          const lastDay = new Date(year, month + 1, 0);
                          const startingDayOfWeek = firstDay.getDay();
                          const daysInMonth = lastDay.getDate();
                          
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);
                          
                          const days = [];
                          for (let i = 0; i < startingDayOfWeek; i++) {
                            days.push(null);
                          }
                          for (let day = 1; day <= daysInMonth; day++) {
                            days.push(day);
                          }
                          
                          return (
                            <div key={monthOffset} className="bg-gray-50 p-3 rounded-lg">
                              <div className="text-center font-semibold text-gray-900 mb-2 text-sm">
                                {monthName}
                              </div>
                              <div className="grid grid-cols-7 gap-1 mb-1">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                  <div key={day} className="text-center text-xs font-medium text-gray-600">
                                    {day}
                                  </div>
                                ))}
                              </div>
                              <div className="grid grid-cols-7 gap-1">
                                {days.map((day, index) => {
                                  if (day === null) {
                                    return <div key={`empty-${index}`} className="aspect-square" />;
                                  }
                                  
                                  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                  const dayDate = new Date(year, month, day);
                                  const isToday = dayDate.getTime() === today.getTime();
                                  const isPast = dayDate < today;
                                  const isSelected = selectedDate === dateStr;
                                  
                                  return (
                                    <button
                                      key={day}
                                      type="button"
                                      onClick={() => !isPast && setSelectedDate(dateStr)}
                                      disabled={isPast}
                                      className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all ${
                                        isSelected
                                          ? 'bg-indigo-600 text-white font-bold shadow-md'
                                          : isToday
                                          ? 'bg-indigo-100 text-indigo-900 font-semibold border-2 border-indigo-400'
                                          : isPast
                                          ? 'text-gray-300 cursor-not-allowed'
                                          : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-600'
                                      }`}
                                    >
                                      {day}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  
                  {selectedProduct.requiresTime && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                      {/* Time Reel */}
                      <div className="relative">
                        <div className="overflow-y-auto h-48 border border-gray-300 rounded-lg bg-white scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                          <div className="p-1">
                            {timeSlots.map((time, index) => {
                              const isSelected = selectedTime === time;
                              return (
                                <button
                                  key={time}
                                  type="button"
                                  onClick={() => setSelectedTime(time)}
                                  className={`w-full px-4 py-3 mb-1 text-left rounded-lg transition-all font-medium ${
                                    isSelected
                                      ? 'bg-indigo-600 text-white shadow-md'
                                      : 'hover:bg-indigo-50 text-gray-700 hover:text-indigo-600'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                      <Clock className="w-4 h-4" />
                                      <span>{time}</span>
                                    </div>
                                    {isSelected && (
                                      <Check className="w-4 h-4" />
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedProduct.duration && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg">
                      <Clock className="w-4 h-4" />
                      <span>Duration: {selectedProduct.duration} minutes</span>
                    </div>
                  )}
                </div>
              )}

              {/* Guest Count for Events */}
              {selectedProduct.category === 'event' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                  <input
                    type="number"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value) || 1)}
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}

              {/* Special Instructions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
                <textarea
                  value={productNotes}
                  onChange={(e) => setProductNotes(e.target.value)}
                  placeholder="Add any special requests..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setProductQuantity(Math.max(1, productQuantity - 1))}
                    className="w-10 h-10 rounded-lg bg-gray-100 border-2 border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-2xl font-bold text-gray-900 w-12 text-center">{productQuantity}</span>
                  <button
                    onClick={() => setProductQuantity(productQuantity + 1)}
                    className="w-10 h-10 rounded-lg bg-gray-100 border-2 border-gray-300 flex items-center justify-center hover:bg-gray-200 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Total Preview */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Total</span>
                  <span className="text-3xl font-bold text-indigo-600">
                    ${((selectedProduct.price + selectedModifiers.reduce((sum, m) => sum + m.price, 0)) * productQuantity).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowProductModal(false)}
                  className="flex-1 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addToCartFromModal}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:from-indigo-700 hover:to-purple-700 flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                  {editingItem ? 'Update Item' : 'Add to Order'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Complete Payment</h2>
              <button
                onClick={() => setShowCheckout(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 text-center">
                <div className="text-sm text-indigo-600 mb-2 font-medium">Total Amount</div>
                <div className="text-5xl font-bold text-indigo-900">${total.toFixed(2)}</div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-bold text-gray-900 capitalize">{paymentMethod}</span>
                </div>
                {customer && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span className="font-bold text-gray-900">{customer.name}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Items:</span>
                  <span className="font-bold text-gray-900">{cart.length}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={completeTransaction}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold hover:from-green-700 hover:to-emerald-700 flex items-center justify-center gap-2 shadow-lg"
                >
                  <Check className="w-5 h-5" />
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Venue/Lane Selector Modal */}
      {showVenueSelector && pendingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div>
                <h2 className="text-2xl font-bold">Select Your {pendingProduct.name.includes('Lane') ? 'Lane' : pendingProduct.name.includes('Room') ? 'Room' : 'Table'}</h2>
                <p className="text-sm opacity-90 mt-1">Choose from available options</p>
              </div>
              <button
                onClick={() => {
                  setShowVenueSelector(false);
                  setPendingProduct(null);
                }}
                className="hover:bg-white/20 rounded-full p-2 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              {/* Venue Map */}
              {pendingProduct.name.includes('Lane') && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Bowling Lanes</h3>
                    <p className="text-sm text-gray-600">Click on any available lane to select</p>
                  </div>

                  {/* Lane Grid */}
                  <div className="grid grid-cols-4 gap-4">
                    {Array.from({ length: 12 }, (_, i) => {
                      const laneNum = i + 1;
                      const isAvailable = Math.random() > 0.3; // Demo: 70% available
                      const isSelected = selectedVenue === `Lane ${laneNum}`;
                      
                      return (
                        <button
                          key={laneNum}
                          onClick={() => isAvailable && handleVenueSelected(`Lane ${laneNum}`)}
                          disabled={!isAvailable}
                          className={`relative p-6 rounded-xl border-3 transition-all ${
                            isSelected
                              ? 'border-indigo-600 bg-indigo-50 scale-105 shadow-xl'
                              : isAvailable
                              ? 'border-green-300 bg-green-50 hover:border-green-500 hover:scale-105 hover:shadow-lg'
                              : 'border-gray-300 bg-gray-100 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          {/* Lane Icon */}
                          <div className="flex flex-col items-center">
                            <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-3 ${
                              isSelected ? 'bg-indigo-600' : isAvailable ? 'bg-green-500' : 'bg-gray-400'
                            }`}>
                              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                              </svg>
                            </div>
                            <div className="font-bold text-lg text-gray-900">Lane {laneNum}</div>
                            <div className={`text-xs font-medium mt-1 ${
                              isAvailable ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {isAvailable ? 'Available' : 'Occupied'}
                            </div>
                          </div>
                          
                          {/* Selected Checkmark */}
                          {isSelected && (
                            <div className="absolute top-2 right-2 bg-indigo-600 rounded-full p-1">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-green-500"></div>
                      <span className="text-sm text-gray-600">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-gray-400"></div>
                      <span className="text-sm text-gray-600">Occupied</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-indigo-600"></div>
                      <span className="text-sm text-gray-600">Selected</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Party Room Map */}
              {pendingProduct.name.includes('Room') && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Party Rooms</h3>
                    <p className="text-sm text-gray-600">Select your preferred room</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { name: 'Rainbow Room', capacity: 30, features: ['Decorations', 'Sound System', 'Party Lights'] },
                      { name: 'Galaxy Room', capacity: 50, features: ['Large Space', 'DJ Booth', 'Dance Floor'] },
                      { name: 'Safari Room', capacity: 25, features: ['Jungle Theme', 'Photo Booth', 'Games'] },
                      { name: 'Ocean Room', capacity: 40, features: ['Blue Theme', 'Projector', 'Karaoke'] },
                    ].map((room) => {
                      const isAvailable = Math.random() > 0.25;
                      const isSelected = selectedVenue === room.name;
                      
                      return (
                        <button
                          key={room.name}
                          onClick={() => isAvailable && handleVenueSelected(room.name)}
                          disabled={!isAvailable}
                          className={`p-6 rounded-xl border-3 transition-all text-left ${
                            isSelected
                              ? 'border-indigo-600 bg-indigo-50 scale-105 shadow-xl'
                              : isAvailable
                              ? 'border-pink-300 bg-pink-50 hover:border-pink-500 hover:scale-105 hover:shadow-lg'
                              : 'border-gray-300 bg-gray-100 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-bold text-lg text-gray-900">{room.name}</h4>
                              <p className="text-sm text-gray-600 mt-1">Capacity: {room.capacity} guests</p>
                            </div>
                            {isSelected && (
                              <div className="bg-indigo-600 rounded-full p-1">
                                <Check className="w-4 h-4 text-white" />
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-1">
                            {room.features.map(feature => (
                              <div key={feature} className="flex items-center gap-2 text-xs text-gray-600">
                                <Check className="w-3 h-3 text-green-600" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                          
                          <div className={`mt-3 text-xs font-medium ${
                            isAvailable ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {isAvailable ? '✓ Available' : '✗ Booked'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* VIP Table Map */}
              {pendingProduct.name.includes('Table') && (
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">VIP Tables</h3>
                    <p className="text-sm text-gray-600">Premium seating with bottle service</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {Array.from({ length: 9 }, (_, i) => {
                      const tableNum = i + 1;
                      const isAvailable = Math.random() > 0.4;
                      const isSelected = selectedVenue === `VIP Table ${tableNum}`;
                      const location = i < 3 ? 'Front' : i < 6 ? 'Center' : 'Back';
                      
                      return (
                        <button
                          key={tableNum}
                          onClick={() => isAvailable && handleVenueSelected(`VIP Table ${tableNum}`)}
                          disabled={!isAvailable}
                          className={`p-5 rounded-xl border-3 transition-all ${
                            isSelected
                              ? 'border-indigo-600 bg-indigo-50 scale-105 shadow-xl'
                              : isAvailable
                              ? 'border-amber-300 bg-amber-50 hover:border-amber-500 hover:scale-105 hover:shadow-lg'
                              : 'border-gray-300 bg-gray-100 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex flex-col items-center">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-2 ${
                              isSelected ? 'bg-indigo-600' : isAvailable ? 'bg-amber-500' : 'bg-gray-400'
                            }`}>
                              <Star className="w-7 h-7 text-white" />
                            </div>
                            <div className="font-bold text-base text-gray-900">Table {tableNum}</div>
                            <div className="text-xs text-gray-500 mt-1">{location} Section</div>
                            <div className={`text-xs font-medium mt-2 ${
                              isAvailable ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {isAvailable ? 'Available' : 'Reserved'}
                            </div>
                          </div>
                          
                          {isSelected && (
                            <div className="absolute top-2 right-2 bg-indigo-600 rounded-full p-1">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Customer Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Add Customer</h2>
              <button
                onClick={() => setShowCustomerModal(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Customer Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowCustomerModal(false)}
                  className="flex-1 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setCustomer({ name: 'Walk-in Customer', membershipLevel: 'silver', points: 150 });
                    setShowCustomerModal(false);
                    toast.success('Customer added');
                  }}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:from-indigo-700 hover:to-purple-700 shadow-lg"
                >
                  Add Customer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
