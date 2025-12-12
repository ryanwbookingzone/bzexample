import React, { useState, useEffect, useCallback, useMemo, Suspense, lazy } from 'react';
import { format } from 'date-fns';
import { useStore } from '../../store/useStore';
import {
  Search,
  User,
  Clock,
  Calendar,
  X,
  Plus,
  Minus,
  Receipt,
  Tag,
  DollarSign,
  CreditCard,
  Smartphone,
  Gift,
  AlertCircle,
  ShoppingCart,
  Filter,
  ChevronDown,
  Trash2,
  Loader2
} from 'lucide-react';
import { useVirtualizedItems } from '../../hooks/useVirtualizedItems';
import VirtualizedItemGrid from './VirtualizedItemGrid';
import { Booking } from '../../types';
import { produce } from 'immer';

// Lazy-loaded components for better initial load performance
const CustomerSearchModal = lazy(() => import('./CustomerSearchModal'));
const PaymentModal = lazy(() => import('./PaymentModal'));
const DiscountModal = lazy(() => import('./DiscountModal'));
const NewBookingModal = lazy(() => import('./NewBookingModal'));

interface POSProps {
  onBookingCreated: (booking: any) => void;
  initialOrderItems?: any[];
  selectedBooking?: Booking | null;
  onBookingProcessed?: () => void;
}

const POS: React.FC<POSProps> = ({ 
  onBookingCreated, 
  initialOrderItems = [], 
  selectedBooking = null,
  onBookingProcessed
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [currentOrder, setCurrentOrder] = useState<any[]>([]);
  const [showCustomerSearch, setShowCustomerSearch] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookingBanner, setBookingBanner] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState(false);
  const { selectedCustomer, setSelectedCustomer, customers } = useStore();

  // Initialize order with items from selected booking
  useEffect(() => {
    if (initialOrderItems && initialOrderItems.length > 0) {
      setCurrentOrder(initialOrderItems);
      setBookingBanner(true);
    }
    
    // If there's a selected booking, set the customer
    if (selectedBooking && selectedBooking.customerId) {
      const customer = customers.find(c => c.id === selectedBooking.customerId);
      if (customer) {
        setSelectedCustomer(customer);
      }
    }
  }, [initialOrderItems, selectedBooking, customers, setSelectedCustomer]);

  const categories = useMemo(() => [
    { id: 'all', name: 'All Items', icon: ShoppingCart },
    { id: 'activities', name: 'Activities', icon: Clock },
    { id: 'food', name: 'Food & Drinks', icon: Receipt },
    { id: 'merchandise', name: 'Merchandise', icon: Tag }
  ], []);

  const subcategories = useMemo(() => ({
    activities: [
      { id: 'bowling', name: 'Bowling' },
      { id: 'arcade', name: 'Arcade' },
      { id: 'laser-tag', name: 'Laser Tag' },
      { id: 'mini-golf', name: 'Mini Golf' }
    ],
    food: [
      { id: 'pizza', name: 'Pizza' },
      { id: 'burgers', name: 'Burgers' },
      { id: 'drinks', name: 'Drinks' },
      { id: 'snacks', name: 'Snacks' }
    ],
    merchandise: [
      { id: 'apparel', name: 'Apparel' },
      { id: 'toys', name: 'Toys' },
      { id: 'accessories', name: 'Accessories' },
      { id: 'collectibles', name: 'Collectibles' }
    ]
  }), []);

  const items = useMemo(() => [
    {
      id: '1',
      name: 'Bowling Lane (1 Hour)',
      price: 25,
      category: 'activities',
      subcategory: 'bowling',
      duration: '1 hour',
      capacity: 6,
      image: 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '2',
      name: 'Arcade Card (100 Credits)',
      price: 20,
      category: 'activities',
      subcategory: 'arcade',
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '3',
      name: 'Laser Tag Session',
      price: 15,
      category: 'activities',
      subcategory: 'laser-tag',
      duration: '30 minutes',
      capacity: 12,
      image: 'https://images.pexels.com/photos/2372945/pexels-photo-2372945.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '4',
      name: 'Mini Golf Round',
      price: 12,
      category: 'activities',
      subcategory: 'mini-golf',
      duration: '1 hour',
      capacity: 4,
      image: 'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '5',
      name: 'Large Pizza',
      price: 18,
      category: 'food',
      subcategory: 'pizza',
      image: 'https://images.pexels.com/photos/2714722/pexels-photo-2714722.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '6',
      name: 'Classic Burger',
      price: 12,
      category: 'food',
      subcategory: 'burgers',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '7',
      name: 'Soft Drink',
      price: 3,
      category: 'food',
      subcategory: 'drinks',
      image: 'https://images.pexels.com/photos/2789328/pexels-photo-2789328.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '8',
      name: 'Nachos',
      price: 8,
      category: 'food',
      subcategory: 'snacks',
      image: 'https://images.pexels.com/photos/1108775/pexels-photo-1108775.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '9',
      name: 'T-Shirt',
      price: 22,
      category: 'merchandise',
      subcategory: 'apparel',
      image: 'https://images.pexels.com/photos/5698851/pexels-photo-5698851.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '10',
      name: 'Plush Toy',
      price: 15,
      category: 'merchandise',
      subcategory: 'toys',
      image: 'https://images.pexels.com/photos/207891/pexels-photo-207891.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    // Additional items for activities
    {
      id: '11',
      name: 'VR Experience',
      price: 30,
      category: 'activities',
      subcategory: 'arcade',
      duration: '30 minutes',
      capacity: 1,
      image: 'https://images.pexels.com/photos/8985506/pexels-photo-8985506.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '12',
      name: 'Bumper Cars',
      price: 10,
      category: 'activities',
      subcategory: 'arcade',
      duration: '15 minutes',
      capacity: 2,
      image: 'https://images.pexels.com/photos/7177772/pexels-photo-7177772.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '13',
      name: 'Bowling Shoes Rental',
      price: 5,
      category: 'activities',
      subcategory: 'bowling',
      image: 'https://images.pexels.com/photos/5739101/pexels-photo-5739101.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '14',
      name: 'Private Bowling Lane',
      price: 45,
      category: 'activities',
      subcategory: 'bowling',
      duration: '2 hours',
      capacity: 8,
      image: 'https://images.pexels.com/photos/344034/pexels-photo-344034.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '15',
      name: 'Laser Tag Group Package',
      price: 120,
      category: 'activities',
      subcategory: 'laser-tag',
      duration: '1 hour',
      capacity: 10,
      image: 'https://images.pexels.com/photos/7871181/pexels-photo-7871181.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '16',
      name: 'Mini Golf Family Package',
      price: 40,
      category: 'activities',
      subcategory: 'mini-golf',
      duration: '2 hours',
      capacity: 4,
      image: 'https://images.pexels.com/photos/6577516/pexels-photo-6577516.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    // Additional items for food
    {
      id: '17',
      name: 'Pepperoni Pizza',
      price: 16,
      category: 'food',
      subcategory: 'pizza',
      image: 'https://images.pexels.com/photos/803290/pexels-photo-803290.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '18',
      name: 'Veggie Pizza',
      price: 15,
      category: 'food',
      subcategory: 'pizza',
      image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '19',
      name: 'Cheese Burger',
      price: 14,
      category: 'food',
      subcategory: 'burgers',
      image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '20',
      name: 'Veggie Burger',
      price: 13,
      category: 'food',
      subcategory: 'burgers',
      image: 'https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '21',
      name: 'Craft Beer',
      price: 7,
      category: 'food',
      subcategory: 'drinks',
      image: 'https://images.pexels.com/photos/1089930/pexels-photo-1089930.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '22',
      name: 'Milkshake',
      price: 6,
      category: 'food',
      subcategory: 'drinks',
      image: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '23',
      name: 'French Fries',
      price: 5,
      category: 'food',
      subcategory: 'snacks',
      image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '24',
      name: 'Chicken Wings',
      price: 12,
      category: 'food',
      subcategory: 'snacks',
      image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    // Additional items for merchandise
    {
      id: '25',
      name: 'Bowling Glove',
      price: 25,
      category: 'merchandise',
      subcategory: 'accessories',
      image: 'https://images.pexels.com/photos/4219812/pexels-photo-4219812.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '26',
      name: 'Sports Cap',
      price: 18,
      category: 'merchandise',
      subcategory: 'apparel',
      image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '27',
      name: 'Arcade Keychain',
      price: 8,
      category: 'merchandise',
      subcategory: 'accessories',
      image: 'https://images.pexels.com/photos/1120563/pexels-photo-1120563.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '28',
      name: 'Gaming Hoodie',
      price: 35,
      category: 'merchandise',
      subcategory: 'apparel',
      image: 'https://images.pexels.com/photos/6311387/pexels-photo-6311387.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '29',
      name: 'Action Figure',
      price: 20,
      category: 'merchandise',
      subcategory: 'toys',
      image: 'https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '30',
      name: 'Board Game',
      price: 30,
      category: 'merchandise',
      subcategory: 'toys',
      image: 'https://images.pexels.com/photos/776654/pexels-photo-776654.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '31',
      name: 'Collector\'s Card Set',
      price: 15,
      category: 'merchandise',
      subcategory: 'collectibles',
      image: 'https://images.pexels.com/photos/6664236/pexels-photo-6664236.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: '32',
      name: 'Limited Edition Poster',
      price: 25,
      category: 'merchandise',
      subcategory: 'collectibles',
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ], []);

  // Use the virtualized items hook for optimized filtering
  const { filteredItems, isLoading } = useVirtualizedItems(
    items,
    selectedCategory,
    selectedSubcategory,
    searchTerm
  );

  const handleItemClick = useCallback((item: any) => {
    // For activities, show booking modal first
    if (item.category === 'activities') {
      setSelectedItem(item);
      setShowBooking(true);
      return;
    }

    setCurrentOrder(prevOrder => {
      const existingItemIndex = prevOrder.findIndex(orderItem => orderItem.id === item.id);

      if (existingItemIndex >= 0) {
        return produce(prevOrder, draft => {
          draft[existingItemIndex].quantity += 1;
        });
      } else {
        return [...prevOrder, { ...item, quantity: 1 }];
      }
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setCurrentOrder(prevOrder => prevOrder.filter(item => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, delta: number) => {
    setCurrentOrder(prevOrder => {
      return produce(prevOrder, draft => {
        const itemIndex = draft.findIndex(item => item.id === itemId);
        if (itemIndex >= 0) {
          const newQuantity = draft[itemIndex].quantity + delta;
          if (newQuantity <= 0) {
            draft.splice(itemIndex, 1);
          } else {
            draft[itemIndex].quantity = newQuantity;
          }
        }
      });
    });
  }, []);

  const calculateSubtotal = useCallback(() => {
    return currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [currentOrder]);

  const calculateTax = useCallback(() => {
    return calculateSubtotal() * 0.08;
  }, [calculateSubtotal]);

  const calculateTotal = useCallback(() => {
    return calculateSubtotal() + calculateTax();
  }, [calculateSubtotal, calculateTax]);

  const handlePaymentComplete = useCallback((details: any) => {
    console.log('Payment completed:', details);
    
    // If this was a booking-related order, notify parent
    if (selectedBooking && onBookingProcessed) {
      onBookingProcessed();
    }
    
    setCurrentOrder([]);
    setShowPayment(false);
    setBookingBanner(false);
  }, [selectedBooking, onBookingProcessed]);

  const handleBookingConfirm = useCallback((bookingDetails: any) => {
    onBookingCreated(bookingDetails);
    setShowBooking(false);
    setSelectedItem(null);
  }, [onBookingCreated]);

  const clearBookingOrder = useCallback(() => {
    setCurrentOrder([]);
    setBookingBanner(false);
    if (onBookingProcessed) {
      onBookingProcessed();
    }
  }, [onBookingProcessed]);

  const handleCategoryClick = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId === 'all' ? null : categoryId);
    setSelectedSubcategory(null);
  }, []);

  const handleSubcategoryClick = useCallback((subcategoryId: string) => {
    setSelectedSubcategory(subcategoryId);
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  // Memoize the subcategory list based on selected category
  const currentSubcategories = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'all') return [];
    return subcategories[selectedCategory as keyof typeof subcategories] || [];
  }, [selectedCategory, subcategories]);

  // Fallback component for Suspense
  const SuspenseFallback = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl shadow-hard animate-pulse">
        <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
      </div>
    </div>
  );

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Left Side - Menu */}
      <div className="flex-1 flex flex-col max-h-screen">
        {/* Booking Banner */}
        {bookingBanner && selectedBooking && (
          <div className="bg-primary-50 border-b border-primary-200 p-3 flex justify-between items-center animate-fade-in">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary-600" />
              <span className="text-sm text-gray-800">
                Viewing booking #{selectedBooking.id.substring(0, 8)} for {selectedCustomer?.name || 'Customer'}
              </span>
            </div>
            <button 
              onClick={clearBookingOrder}
              className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        
        {/* Search and Customer */}
        <div className="p-4 border-b border-gray-200 bg-white shadow-soft">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setShowCustomerSearch(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 ${
                selectedCustomer 
                  ? 'border-primary-300 bg-primary-50 text-primary-700 hover:bg-primary-100' 
                  : 'border-gray-300 hover:border-gray-400 text-gray-700'
              }`}
            >
              {selectedCustomer ? (
                <>
                  <User className="w-4 h-4" />
                  <span className="font-medium">{selectedCustomer.name}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4" />
                  <span>Select Customer</span>
                </>
              )}
            </button>
            
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="input pl-10"
              />
              {searchTerm && (
                <button 
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-lg border ${
                showFilters 
                  ? 'border-primary-300 bg-primary-50 text-primary-700' 
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`pos-category ${
                  (category.id === 'all' && !selectedCategory) || selectedCategory === category.id
                    ? 'pos-category-active'
                    : 'pos-category-inactive'
                }`}
              >
                {category.icon && <category.icon className="w-4 h-4" />}
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Subcategories */}
          {currentSubcategories.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pt-3 scrollbar-hide">
              {currentSubcategories.map(subcategory => (
                <button
                  key={subcategory.id}
                  onClick={() => handleSubcategoryClick(subcategory.id)}
                  className={`pos-subcategory ${
                    selectedSubcategory === subcategory.id
                      ? 'pos-subcategory-active'
                      : 'pos-subcategory-inactive'
                  }`}
                >
                  {subcategory.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Menu Grid - Using virtualized grid for performance */}
        <div className="flex-1 overflow-hidden p-4 bg-gray-50">
          <VirtualizedItemGrid 
            items={filteredItems} 
            isLoading={isLoading}
            onItemClick={handleItemClick} 
          />
        </div>
      </div>

      {/* Right Side - Order */}
      <div className="w-[380px] bg-white border-l border-gray-200 flex flex-col max-h-screen shadow-soft">
        {/* Order Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">Current Order</h2>
            {currentOrder.length > 0 && (
              <button 
                onClick={() => setCurrentOrder([])}
                className="text-sm text-gray-500 hover:text-danger-600 flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
          {selectedCustomer && (
            <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
              <User className="w-4 h-4 text-gray-400" />
              <span>{selectedCustomer.name}</span>
              {selectedCustomer.membershipLevel && (
                <span className="badge badge-primary capitalize">{selectedCustomer.membershipLevel}</span>
              )}
            </div>
          )}
        </div>
        
        {/* Order Items */}
        <div className="flex-1 overflow-y-auto p-3">
          {currentOrder.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <p className="font-medium text-gray-500">No items in order</p>
              <p className="text-sm mt-1 text-gray-400">Select items from the menu</p>
            </div>
          ) : (
            <div className="space-y-2">
              {currentOrder.map((item, index) => (
                <div key={`${item.id}-${index}`} className="pos-item p-3 animate-scale">
                  <div className="flex items-center">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-lg"
                      loading="lazy"
                      width="56"
                      height="56"
                    />
                    <div className="flex-1 min-w-0 pl-3">
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-gray-800 truncate">{item.name}</h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-danger-500 p-1 rounded-full hover:bg-gray-100"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      {item.category === 'activities' && (
                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{format(new Date(), 'MMM d, yyyy')}</span>
                          <Clock className="w-3 h-3 ml-2" />
                          <span>{format(new Date().setHours(new Date().getHours() + 1), 'h:mm a')}</span>
                          <Users className="w-3 h-3 ml-2" />
                          <span>{item.capacity} guests max</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="mx-2 font-medium text-gray-800 w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-primary-600 font-medium">${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="p-4 space-y-2 bg-gray-50 border-t border-gray-200">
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
              <span className="text-primary-600 text-lg">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="p-4 border-t border-gray-200">
          <div className="grid grid-cols-4 gap-2 mb-3">
            <button
              onClick={() => setShowDiscount(true)}
              disabled={currentOrder.length === 0}
              className="pos-payment-method disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Tag className="w-5  h-5 text-warning-500" />
              <span className="text-xs font-medium text-gray-700">Discount</span>
            </button>
            <button
              onClick={() => setShowPayment(true)}
              disabled={currentOrder.length === 0}
              className="pos-payment-method disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <DollarSign className="w-5 h-5 text-success-500" />
              <span className="text-xs font-medium text-gray-700">Cash</span>
            </button>
            <button
              onClick={() => setShowPayment(true)}
              disabled={currentOrder.length === 0}
              className="pos-payment-method disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CreditCard className="w-5 h-5 text-primary-500" />
              <span className="text-xs font-medium text-gray-700">Card</span>
            </button>
            <button
              onClick={() => setShowPayment(true)}
              disabled={currentOrder.length === 0}
              className="pos-payment-method disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Smartphone className="w-5 h-5 text-secondary-500" />
              <span className="text-xs font-medium text-gray-700">Mobile</span>
            </button>
          </div>
          
          <button
            onClick={() => setShowPayment(true)}
            disabled={currentOrder.length === 0}
            className="btn btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CreditCard className="w-5 h-5" />
            Complete Payment
          </button>
        </div>
      </div>

      {/* Modals - Using Suspense for lazy loading */}
      <Suspense fallback={<SuspenseFallback />}>
        {showCustomerSearch && (
          <CustomerSearchModal
            onClose={() => setShowCustomerSearch(false)}
            onSelect={(customer) => {
              setSelectedCustomer(customer);
              setShowCustomerSearch(false);
            }}
          />
        )}

        {showPayment && (
          <PaymentModal
            amount={calculateTotal()}
            onClose={() => setShowPayment(false)}
            onComplete={handlePaymentComplete}
          />
        )}

        {showDiscount && (
          <DiscountModal
            subtotal={calculateSubtotal()}
            onClose={() => setShowDiscount(false)}
            onApply={(discount) => {
              setShowDiscount(false);
            }}
          />
        )}

        {showBooking && selectedItem && (
          <NewBookingModal
            selectedActivity={selectedItem}
            onClose={() => {
              setShowBooking(false);
              setSelectedItem(null);
            }}
            onConfirm={handleBookingConfirm}
          />
        )}
      </Suspense>
    </div>
  );
};

export default React.memo(POS);