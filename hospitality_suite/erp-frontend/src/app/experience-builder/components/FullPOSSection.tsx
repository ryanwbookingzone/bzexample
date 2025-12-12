'use client';

/**
 * FULL UNIFIED POS - Embedded in Experience Builder
 * Complete POS functionality integrated with the experience builder cart
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShoppingCart, Plus, Minus, X, Search, Clock, User,
  Utensils, Coffee, GamepadIcon, Package, Calendar,
  PartyPopper, Check, Star, ChevronRight, Edit2,
  CreditCard, DollarSign, Gift, Percent, Tag, Hotel, Film
} from 'lucide-react';
import { useExperienceBuilderStore, type ItemType } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';
import Image from 'next/image';

// Types (same as unified POS)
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
  subcategory?: string;
  image?: string;
  inStock: boolean;
  description?: string;
  modifiers?: Modifier[];
  requiresDate?: boolean;
  requiresTime?: boolean;
  duration?: number;
  isCombo?: boolean;
  savings?: number;
}

// Subcategories for each main category
const subcategories = {
  food: ['Appetizers', 'Entrees', 'Pizza', 'Desserts', 'Kids Menu', 'Shareable Platters'],
  beverage: ['Soft Drinks', 'Energy Drinks', 'Beer & Wine', 'Cocktails', 'Coffee & Tea', 'Smoothies'],
  arcade: ['Game Cards', 'Prize Tickets', 'Play Passes', 'Bonus Packages'],
  booking: ['Single Attractions', 'Combo Deals', 'VIP Experiences', 'Monday Specials', 'Unlimited Passes'],
  event: ['Birthday Parties', 'Field Trips', 'Corporate Events', 'Private Rentals', 'Team Building', 'Holiday Parties'],
  retail: ['Merchandise', 'Gift Cards', 'Souvenirs', 'Apparel']
};

// 🎉 ALL DATA NOW COMES FROM MARIADB - NO MORE STATIC PRODUCTS!
// All items (combos, attractions, food, game cards, retail) loaded from database via APIs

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

export default function FullPOSSection() {
  const { addToCart, selectedLocation } = useExperienceBuilderStore();
  const [posProducts, setPosProducts] = useState<POSProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dataSource, setDataSource] = useState<'json' | 'mariadb'>('mariadb');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<POSProduct | null>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);
  const [productNotes, setProductNotes] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // Load products from MariaDB on mount
  useEffect(() => {
    async function loadProducts() {
      try {
        setIsLoading(true);
        console.log('🔄 Loading data from MariaDB APIs...');
        
        const [packagesRes, attractionsRes, foodRes, gameCardsRes, retailRes] = await Promise.all([
          fetch('/api/party-packages').then(r => r.json()),
          fetch('/api/attractions').then(r => r.json()),
          fetch('/api/food-menu').then(r => r.json()),
          fetch('/api/game-cards').then(r => r.json()),
          fetch('/api/retail-items').then(r => r.json())
        ]);

        if (packagesRes.success && attractionsRes.success && foodRes.success && gameCardsRes.success && retailRes.success) {
          // Transform party packages
          const packages: POSProduct[] = (packagesRes.packages || []).map((pkg: any) => ({
            id: pkg.id,
            name: pkg.name,
            price: parseFloat(pkg.price),
            category: 'event' as const,
            subcategory: 'Birthday Parties',
            inStock: pkg.is_active === 1,
            image: pkg.image || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
            description: pkg.description || pkg.name,
            requiresDate: true,
            requiresTime: true,
            duration: pkg.duration || 2,
            modifiers: []
          }));

          // Transform attractions (includes combos and VIP)
          const attractions: POSProduct[] = (attractionsRes.attractions || []).map((attr: any) => {
            const isCombo = attr.id?.includes('combo_');
            const isVIP = attr.id?.includes('vip_');
            return {
              id: attr.id,
              name: attr.name,
              price: parseFloat(attr.weekday_price || attr.base_price || attr.price || 0),
              category: 'booking' as const,
              subcategory: isCombo ? 'Combo Deals' : isVIP ? 'VIP Experiences' : 'Single Attractions',
              inStock: attr.is_active === 1,
              image: attr.image || 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
              description: attr.description || attr.name,
              requiresDate: true,
              requiresTime: true,
              duration: attr.duration || 30,
              isCombo: isCombo,
              savings: isCombo ? (attr.id === 'combo_ultimate' ? 15 : attr.id === 'combo_family' ? 30 : 12) : undefined,
              modifiers: []
            };
          });

          // Transform food items
          const food: POSProduct[] = (foodRes.foodMenu || []).map((item: any) => ({
            id: item.id,
            name: item.name,
            price: parseFloat(item.price),
            category: (item.category === 'game_card' ? 'beverage' : item.category === 'beverage' ? 'beverage' : 'food') as 'food' | 'beverage',
            subcategory: item.menu_category || (item.category === 'beverage' ? 'Beverages' : 'Entrees'),
            inStock: item.is_active === 1,
            image: item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
            description: item.description || item.name,
            modifiers: []
          }));

          // Transform game cards
          const gameCards: POSProduct[] = (gameCardsRes.gameCards || []).map((card: any) => ({
            id: card.id,
            name: card.name,
            price: parseFloat(card.price),
            category: 'arcade' as const,
            subcategory: card.name.includes('Unlimited') ? 'Play Passes' : card.name.includes('Bonus') ? 'Bonus Packages' : 'Game Cards',
            inStock: card.is_active === 1,
            image: card.image || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
            description: card.description || card.name,
            modifiers: []
          }));

          // Transform retail items
          const retail: POSProduct[] = (retailRes.retailItems || []).map((item: any) => ({
            id: item.id,
            name: item.name,
            price: parseFloat(item.price),
            category: 'retail' as const,
            subcategory: item.name.includes('Gift Card') ? 'Gift Cards' : item.name.includes('T-Shirt') ? 'Apparel' : 'Merchandise',
            inStock: item.is_active === 1,
            image: item.image || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800',
            description: item.description || item.name,
            modifiers: []
          }));

          // ALL DATA FROM MARIADB - NO STATIC PRODUCTS
          const allProducts = [...food, ...attractions, ...packages, ...gameCards, ...retail];
          setPosProducts(allProducts);
          setDataSource('mariadb');
          
          console.log('✅ Loaded from MariaDB:', {
            food: food.length,
            attractions: attractions.length,
            packages: packages.length,
            gameCards: gameCards.length,
            retail: retail.length,
            total: allProducts.length
          });
          
          toast.success(`Loaded ${allProducts.length} items from database! 🎉`);
        } else {
          throw new Error('API returned unsuccessful response');
        }
      } catch (error) {
        console.error('❌ Failed to load from MariaDB:', error);
        setPosProducts([]);
        setDataSource('json');
        toast.error('Failed to load products from database');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedSubcategory('all'); // Reset subcategory when main category changes
  };

  // Get subcategories for current category
  const currentSubcategories = useMemo(() => {
    if (selectedCategory === 'all') return [];
    return subcategories[selectedCategory as keyof typeof subcategories] || [];
  }, [selectedCategory]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return posProducts.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSubcategory = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      // Location filter: If specific location selected, show all products (location-specific filtering can be added later)
      // For now, all products are available at all locations
      return matchesCategory && matchesSubcategory && matchesSearch && product.inStock;
    });
  }, [selectedCategory, selectedSubcategory, searchTerm, selectedLocation]);

  // Add item directly to cart (quick add with default values)
  const quickAddToCart = (product: POSProduct) => {
    // If product has modifiers or requires date/time, open modal
    if ((product.modifiers && product.modifiers.length > 0) || product.requiresDate || product.requiresTime) {
      openProductModal(product);
      return;
    }

    // Otherwise add directly to cart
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
        modifiers: [],
        notes: '',
      },
    });

    toast.success(`Added ${product.name} to your experience!`);
  };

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
      const othersOfSameType = selectedModifiers.filter(m => {
        const originalMod = selectedProduct?.modifiers?.find(om => om.id === m.id);
        return originalMod?.type !== modifier.type;
      });
      setSelectedModifiers([...othersOfSameType, { id: modifier.id, name: modifier.name, price: modifier.price }]);
    } else {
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
    
    if (selectedProduct.requiresDate && !selectedDate) {
      toast.error('Please select a date');
      return;
    }
    if (selectedProduct.requiresTime && !selectedTime) {
      toast.error('Please select a time');
      return;
    }

    const itemType: ItemType = 
      selectedProduct.category === 'food' || selectedProduct.category === 'beverage' ? 'food' :
      selectedProduct.category === 'arcade' ? 'activity' : 'food';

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

  const categories = [
    { id: 'all', name: 'All', icon: ShoppingCart },
    { id: 'food', name: 'Food', icon: Utensils },
    { id: 'beverage', name: 'Drinks', icon: Coffee },
    { id: 'booking', name: 'Attractions', icon: Calendar },
    { id: 'event', name: 'Events & Parties', icon: PartyPopper },
    { id: 'arcade', name: 'Game Cards', icon: GamepadIcon },
    { id: 'retail', name: 'Retail & Gifts', icon: Package },
  ];

  return (
    <>
      <section className="bg-white rounded-2xl shadow-xl border-2 border-indigo-200 overflow-hidden relative z-0">
        {/* Quick Filters - Hotel, Movies, Dining, Activities */}
        <div className="border-b border-gray-200 px-6 py-4 bg-white">
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => {
                const element = document.getElementById('section-hotel');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white bg-blue-500 hover:opacity-90 transition-opacity shadow-md hover:shadow-lg"
            >
              <Hotel size={20} />
              <span className="font-medium">Hotel</span>
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('section-movies');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white bg-purple-500 hover:opacity-90 transition-opacity shadow-md hover:shadow-lg"
            >
              <Film size={20} />
              <span className="font-medium">Movies</span>
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('section-dining');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white bg-orange-500 hover:opacity-90 transition-opacity shadow-md hover:shadow-lg"
            >
              <Utensils size={20} />
              <span className="font-medium">Dining</span>
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('section-activities');
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white bg-green-500 hover:opacity-90 transition-opacity shadow-md hover:shadow-lg"
            >
              <GamepadIcon size={20} />
              <span className="font-medium">Activities</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="border-b border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm transition-all whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-gradient-to-r from-orange-500 to-pink-600 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subcategory Filters - Appear when category is selected */}
        {currentSubcategories.length > 0 && (
          <div className="px-6 py-3 bg-gradient-to-r from-orange-50 to-pink-50 border-b border-orange-200">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-900">
                Filter by {categories.find(c => c.id === selectedCategory)?.name} Type:
              </span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedSubcategory('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedSubcategory === 'all'
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-orange-100 border border-gray-300'
                }`}
              >
                All
              </button>
              {currentSubcategories.map(subcat => (
                <button
                  key={subcat}
                  onClick={() => setSelectedSubcategory(subcat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedSubcategory === subcat
                      ? 'bg-orange-600 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-orange-100 border border-gray-300'
                  }`}
                >
                  {subcat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search Jack's Snacks menu, attractions, party packages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Products Grid - OPTIMIZED 4 COLUMN LAYOUT */}
        <div className="p-6 bg-gray-50">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => {
              const Icon = categoryIcons[product.category];
              return (
                <button
                  key={product.id}
                  onClick={() => quickAddToCart(product)}
                  className={`relative p-4 rounded-xl border-2 transition-all hover:shadow-2xl hover:scale-105 group ${categoryColors[product.category]}`}
                >
                  {product.image && (
                    <div className="w-full h-28 mb-3 rounded-lg overflow-hidden bg-white">
                      <Image 
                        src={product.image} 
                        alt={product.name}
                        width={200}
                        height={112}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  {!product.image && (
                    <div className="flex justify-center mb-3">
                      <Icon className="w-16 h-16" />
                    </div>
                  )}
                  <div className="text-center">
                    <div className="font-bold text-sm mb-1 line-clamp-2">{product.name}</div>
                    {product.isCombo && product.savings ? (
                      <div className="space-y-1">
                        <div className="text-2xl font-bold text-green-600">${product.price.toFixed(2)}</div>
                        <div className="text-xs text-green-700 font-semibold bg-green-100 rounded-full px-2 py-1 inline-block">
                          Save ${product.savings.toFixed(2)}!
                        </div>
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-indigo-600">${product.price.toFixed(2)}</div>
                    )}
                    {product.subcategory && (
                      <div className="text-[10px] text-gray-500 mt-1">{product.subcategory}</div>
                    )}
                  </div>
                  {/* Badges */}
                  {product.isCombo && (
                    <div className="absolute top-2 left-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full px-2 py-1 shadow-md">
                      <span className="text-[10px] font-bold">COMBO DEAL</span>
                    </div>
                  )}
                  {product.modifiers && product.modifiers.length > 0 && (
                    <div className="absolute top-2 right-2 bg-yellow-400 rounded-full p-1 shadow-sm">
                      <Star className="w-4 h-4 text-yellow-900" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No products found</p>
              <p className="text-gray-400 text-sm">Try a different search or category</p>
            </div>
          )}
        </div>
      </section>

      {/* Product Customization Modal - LEFT POSITIONED */}
      {showProductModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-start justify-start z-50 p-6 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto ml-4 mt-4">
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-3 flex items-center justify-between rounded-t-2xl z-10">
              <div>
                <h2 className="text-xl font-bold">{selectedProduct.name}</h2>
                <p className="text-sm opacity-90">${selectedProduct.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => setShowProductModal(false)}
                className="hover:bg-white/20 rounded-full p-1.5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {selectedProduct.image && (
                <div className="w-full h-32 rounded-xl overflow-hidden bg-gray-100">
                  <Image 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    width={600}
                    height={128}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}

              {selectedProduct.description && (
                <p className="text-gray-600 text-sm">{selectedProduct.description}</p>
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
                        <h3 className="font-bold text-gray-900 mb-2 text-sm capitalize">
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
                                    ? 'border-indigo-600 bg-indigo-50 shadow-md'
                                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <div className={`w-5 h-5 rounded-${isRadio ? 'full' : 'md'} border-2 flex items-center justify-center ${
                                    isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300'
                                  }`}>
                                    {isSelected && <Check className="w-3 h-3 text-white" />}
                                  </div>
                                  <span className="font-medium text-gray-900 text-sm">{modifier.name}</span>
                                </div>
                                {modifier.price > 0 && (
                                  <span className="text-green-600 font-bold text-sm">+${modifier.price.toFixed(2)}</span>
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
                <label className="block text-xs font-bold text-gray-900 mb-1">Special Instructions</label>
                <textarea
                  value={productNotes}
                  onChange={(e) => setProductNotes(e.target.value)}
                  placeholder="Add any special requests..."
                  rows={2}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none text-sm"
                />
              </div>

              {/* Quantity & Total in one row */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-gray-900 mb-2">Quantity</label>
                  <div className="flex items-center gap-2">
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
                <div className="flex-1 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-3 border-2 border-indigo-200">
                  <div className="text-center">
                    <span className="text-gray-700 font-bold text-xs block mb-1">Total</span>
                    <span className="text-2xl font-bold text-indigo-600">
                      ${((selectedProduct.price + selectedModifiers.reduce((sum, m) => sum + m.price, 0)) * productQuantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowProductModal(false)}
                  className="flex-1 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 font-bold text-sm hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={addToCartFromModal}
                  className="flex-1 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm hover:from-indigo-700 hover:to-purple-700 flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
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

