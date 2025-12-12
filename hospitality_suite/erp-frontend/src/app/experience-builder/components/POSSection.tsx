'use client';

import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, Plus, Minus, X, Search, Clock,
  Utensils, Coffee, GamepadIcon, Package, Calendar,
  PartyPopper, Check, Star, ChevronRight, Edit2
} from 'lucide-react';
import { useExperienceBuilderStore, type ItemType } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';
import Image from 'next/image';

// Types
interface Modifier {
  id: string;
  name: string;
  price: number;
  type: 'size' | 'topping' | 'extra' | 'option';
}

interface SelectedModifier {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}

interface POSProduct {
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

// Sample products
const posProducts: POSProduct[] = [
  // Food
  { 
    id: 'f1', 
    name: 'Pizza (Large)', 
    price: 18.99, 
    category: 'food', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=256&h=256&fit=crop',
    description: 'Delicious hand-tossed pizza',
    modifiers: [
      { id: 'm1', name: 'Slice', price: 0, type: 'size' },
      { id: 'm2', name: 'Whole', price: 0, type: 'size' },
      { id: 'm3', name: 'Extra Cheese', price: 1.50, type: 'topping' },
      { id: 'm4', name: 'Pepperoni', price: 2.00, type: 'topping' },
      { id: 'm5', name: 'Sausage', price: 2.00, type: 'topping' },
    ]
  },
  { 
    id: 'f2', 
    name: 'Wings (12pc)', 
    price: 14.99, 
    category: 'food', 
    inStock: true,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=256&h=256&fit=crop',
    modifiers: [
      { id: 'w1', name: 'Buffalo', price: 0, type: 'option' },
      { id: 'w2', name: 'BBQ', price: 0, type: 'option' },
      { id: 'w3', name: 'Honey Garlic', price: 0, type: 'option' },
    ]
  },
  { id: 'f3', name: 'Nachos', price: 9.99, category: 'food', inStock: true },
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
    modifiers: [
      { id: 's1', name: 'Small', price: 0, type: 'size' },
      { id: 's2', name: 'Medium', price: 0.50, type: 'size' },
      { id: 's3', name: 'Large', price: 1.00, type: 'size' },
    ]
  },
  { id: 'b2', name: 'Water', price: 1.99, category: 'beverage', inStock: true },
  { id: 'b3', name: 'Energy Drink', price: 3.99, category: 'beverage', inStock: true },
  { id: 'b4', name: 'Beer', price: 5.99, category: 'beverage', inStock: true },
  { id: 'b5', name: 'Cocktail', price: 8.99, category: 'beverage', inStock: true },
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

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

export default function POSSection() {
  const { addToCart } = useExperienceBuilderStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<POSProduct | null>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);
  const [productNotes, setProductNotes] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // Filtered products
  const filteredProducts = useMemo(() => {
    return posProducts.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch && product.inStock;
    });
  }, [selectedCategory, searchTerm]);

  // Open product modal
  const openProductModal = (product: POSProduct) => {
    setSelectedProduct(product);
    setSelectedModifiers([]);
    setProductNotes('');
    setProductQuantity(1);
    setSelectedDate('');
    setSelectedTime('');
    setShowProductModal(true);
  };

  // Toggle modifier
  const toggleModifier = (modifier: Modifier) => {
    const exists = selectedModifiers.find(m => m.id === modifier.id);
    
    if (modifier.type === 'size' || modifier.type === 'option') {
      // Radio button behavior
      const othersOfSameType = selectedModifiers.filter(m => {
        const originalMod = selectedProduct?.modifiers?.find(om => om.id === m.id);
        return originalMod?.type !== modifier.type;
      });
      setSelectedModifiers([...othersOfSameType, { id: modifier.id, name: modifier.name, price: modifier.price }]);
    } else {
      // Checkbox behavior
      if (exists) {
        setSelectedModifiers(selectedModifiers.filter(m => m.id !== modifier.id));
      } else {
        setSelectedModifiers([...selectedModifiers, { id: modifier.id, name: modifier.name, price: modifier.price, quantity: 1 }]);
      }
    }
  };

  // Add to cart
  const addToCartFromModal = () => {
    if (!selectedProduct) return;
    
    // Validation
    if (selectedProduct.requiresDate && !selectedDate) {
      toast.error('Please select a date');
      return;
    }
    if (selectedProduct.requiresTime && !selectedTime) {
      toast.error('Please select a time');
      return;
    }

    // Map to experience builder cart item
    const itemType: ItemType = 
      selectedProduct.category === 'food' || selectedProduct.category === 'beverage' ? 'food' :
      selectedProduct.category === 'arcade' ? 'activity' :
      selectedProduct.category === 'booking' ? 'activity' :
      selectedProduct.category === 'event' ? 'activity' : 'food';

    // Calculate modifiers total
    const modifiersTotal = selectedModifiers.reduce((sum, mod) => sum + mod.price, 0);
    const unitPrice = selectedProduct.price + modifiersTotal;
    const totalPrice = unitPrice * productQuantity;

    addToCart({
      type: itemType,
      category: selectedProduct.category,
      title: selectedProduct.name,
      date: new Date(selectedDate || new Date()),
      time: selectedTime || '12:00 PM',
      duration: selectedProduct.duration || 30,
      durationUnit: 'minutes',
      quantity: productQuantity,
      unitPrice: unitPrice,
      totalPrice: totalPrice,
      details: {
        description: selectedProduct.description || selectedProduct.name,
        image: selectedProduct.image || '/placeholder.png',
        modifiers: selectedModifiers,
        notes: productNotes,
      },
    });

    toast.success(`Added ${selectedProduct.name} to your experience!`);
    setShowProductModal(false);
  };

  // Quick add (no customization)
  const quickAddToCart = (product: POSProduct) => {
    if (product.modifiers?.length || product.requiresDate || product.requiresTime) {
      openProductModal(product);
      return;
    }

    const itemType: ItemType = 
      product.category === 'food' || product.category === 'beverage' ? 'food' :
      product.category === 'arcade' ? 'activity' : 'food';

    addToCart({
      type: itemType,
      category: product.category,
      title: product.name,
      date: new Date(),
      time: '12:00 PM',
      duration: product.duration || 30,
      durationUnit: 'minutes',
      quantity: 1,
      unitPrice: product.price,
      totalPrice: product.price,
      details: {
        description: product.description || product.name,
        image: product.image || '/placeholder.png',
      },
    });

    toast.success(`Added ${product.name}`);
  };

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'food', name: 'Food' },
    { id: 'beverage', name: 'Drinks' },
    { id: 'arcade', name: 'Games' },
  ];

  return (
    <>
      <section className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-6 h-6" />
            <div>
              <h2 className="text-xl font-bold">Quick Add Food & Drinks</h2>
              <p className="text-sm opacity-90">Add items directly to your experience</p>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="border-b border-gray-200 px-6 py-3">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-3 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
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
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
      </section>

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
                  Add to Experience
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

