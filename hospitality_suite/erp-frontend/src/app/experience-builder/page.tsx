'use client';

/**
 * 🌟 ULTIMATE EXPERIENCE BUILDER
 * The ONE page where guests book EVERYTHING
 * 
 * Cinema + Guest Experience + Unified Schedule + Unified POS = ONE SCREEN
 */

import React, { useEffect, useState } from 'react';
import { 
  Calendar, Film, Hotel, Utensils, GamepadIcon, ShoppingCart,
  Users, DollarSign, Sparkles, Search, ChevronDown, Eye, EyeOff,
  CreditCard, Popcorn
} from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast, { Toaster } from 'react-hot-toast';

// Components
import HeaderBar from './components/HeaderBar';
import SearchBar from './components/SearchBar';
import QuickFilters from './components/QuickFilters';
import { SmartUpsellAgent } from '@/components/recommendations/SmartUpsellAgent';
import MoviesSection from './components/MoviesSection';
import HotelSection from './components/HotelSection';
import ActivitiesSection from './components/ActivitiesSection';
import DiningSection from './components/DiningSection';
import FoodSection from './components/FoodSection';
import GameCardSection from './components/GameCardSection';
import POSSection from './components/POSSection';
import FullPOSSection from './components/FullPOSSection';
import TimelinePanel from './components/TimelinePanel';
import ConflictsPanel from './components/ConflictsPanel';
import CartSummary from './components/CartSummary';
import SuggestionsPanel from './components/SuggestionsPanel';
import CheckoutButton from './components/CheckoutButton';
import CinemaSeatPickerModal from './components/CinemaSeatPickerModal';
import CheckoutModal from './components/CheckoutModal';
import DatePickerModal from './components/DatePickerModal';
import GuestManagerModal from './components/GuestManagerModal';
import WaiverSignModal from './components/WaiverSignModal';
import PromoCodeModal from './components/PromoCodeModal';
import ResourceAssignmentModal from './components/ResourceAssignmentModal';
import CheckInModal from './components/CheckInModal';

// Section visibility configuration (order: Activities → Movies → Events → Food & Bev → Hotel → Game Cards)
const SECTION_CONFIG = [
  { id: 'activities', label: 'Activities', icon: GamepadIcon, color: 'bg-green-500' },
  { id: 'movies', label: 'Movies', icon: Film, color: 'bg-purple-500' },
  { id: 'dining', label: 'Events & Dining', icon: Utensils, color: 'bg-orange-500' },
  { id: 'food', label: 'Food & Bev', icon: Popcorn, color: 'bg-red-500' },
  { id: 'hotel', label: 'Hotel', icon: Hotel, color: 'bg-blue-500' },
  { id: 'gamecards', label: 'Game Cards', icon: CreditCard, color: 'bg-indigo-500' },
];

export default function ExperienceBuilderPage() {
  const {
    activeModal,
    selectedMovie,
    setActiveModal,
    addToCart,
    cartItems,
  } = useExperienceBuilderStore();

  // Section visibility state
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({
    activities: true,
    movies: true,
    dining: true,
    food: true,
    hotel: true,
    gamecards: true,
  });
  const [showSectionFilter, setShowSectionFilter] = useState(false);
  const filterRef = React.useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setShowSectionFilter(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSection = (sectionId: string) => {
    setVisibleSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const visibleCount = Object.values(visibleSections).filter(Boolean).length;

  // Load available products for recommendations from MariaDB
  const [availableProducts, setAvailableProducts] = React.useState<any[]>([]);

  useEffect(() => {
    async function loadProductsForRecommendations() {
      try {
        console.log('🔄 Loading products for AI recommendations from MariaDB...');
        
        // Fetch from MariaDB APIs in parallel
        const [packagesRes, attractionsRes, foodRes] = await Promise.all([
          fetch('/api/party-packages').then(r => r.json()),
          fetch('/api/attractions').then(r => r.json()),
          fetch('/api/food-menu').then(r => r.json())
        ]);

        const products = [
          // Food & beverage items
          ...(foodRes.items || []).map((item: any) => ({
            id: item.id,
            name: item.name,
            price: parseFloat(item.price),
            category: item.item_type === 'beverage' ? 'beverage' : 'food',
            image: item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
            description: item.description || item.name,
          })),
          // Attractions
          ...(attractionsRes.attractions || []).map((attr: any) => ({
            id: attr.id,
            name: attr.name,
            price: parseFloat(attr.weekday_price || 25),
            category: 'activity',
            image: attr.image || 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
            description: attr.description || attr.name,
          })),
          // Party packages
          ...(packagesRes.packages || []).map((pkg: any) => ({
            id: pkg.id,
            name: pkg.name,
            price: parseFloat(pkg.price),
            category: 'event',
            image: pkg.image || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
            description: pkg.description || pkg.name,
          })),
        ];
        
        setAvailableProducts(products);
        console.log('✅ Loaded', products.length, 'products for recommendations from MariaDB');
      } catch (err) {
        console.error('Error loading products for recommendations:', err);
        setAvailableProducts([]);
      }
    }

    loadProductsForRecommendations();
  }, []);

  // Initial setup
  useEffect(() => {
    // Show welcome toast
    if (cartItems.length === 0) {
      toast('👋 Welcome! Build your perfect experience', {
        duration: 4000,
        icon: '🎉',
      });
    }
  }, [cartItems.length]);

  return (
    <>
      <Toaster position="top-right" />
      
      {/* 🎯 Smart Upsell Agent - Non-intrusive left-side popups */}
      <SmartUpsellAgent
        cartItems={cartItems}
        availableProducts={availableProducts}
        onAddToCart={(product) => {
          addToCart({
            type: product.category === 'food' || product.category === 'beverage' ? 'food' :
                  product.category === 'activity' ? 'activity' : 
                  product.category === 'event' ? 'activity' : 'gamecard',
            category: product.category,
            title: product.name,
            date: new Date(),
            time: '12:00 PM',
            duration: 60,
            durationUnit: 'minutes',
            quantity: 1,
            unitPrice: product.price,
            totalPrice: product.price,
            details: {
              description: product.description || '',
              image: product.image || '',
              discount: product.discount,
              originalPrice: product.originalPrice,
            },
          });
        }}
      />
      
      <div className="flex flex-col h-full bg-gray-50">
        {/* Header Bar - Fixed at top */}
        <HeaderBar />
        
        {/* Spacer for fixed header */}
        <div className="h-20 flex-shrink-0" />
        
        {/* Main Content - Split View with Resizable Panels */}
        <div className="flex flex-1 min-h-0 relative z-0">
          {/* LEFT: Browse & Add (Flexible width) */}
          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-4 relative z-0">
            {/* FULL Unified POS System - COMPLETE INTEGRATION! */}
            <FullPOSSection />
            
            {/* Section Visibility Filter Dropdown */}
            <div className="relative" ref={filterRef}>
              <button
                onClick={() => setShowSectionFilter(!showSectionFilter)}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all shadow-sm"
              >
                <Eye size={18} className="text-purple-600" />
                <span className="font-medium text-gray-700">
                  Visible Sections ({visibleCount}/{SECTION_CONFIG.length})
                </span>
                <ChevronDown size={18} className={`text-gray-500 transition-transform ${showSectionFilter ? 'rotate-180' : ''}`} />
              </button>
              
              {showSectionFilter && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border-2 border-gray-100 z-50 overflow-hidden">
                  <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-indigo-50 border-b border-gray-200">
                    <h3 className="font-bold text-gray-800 text-sm">Toggle Section Visibility</h3>
                    <p className="text-xs text-gray-500">Click to show/hide sections</p>
                  </div>
                  <div className="p-2">
                    {SECTION_CONFIG.map(section => {
                      const Icon = section.icon;
                      const isVisible = visibleSections[section.id];
                      return (
                        <button
                          key={section.id}
                          onClick={() => toggleSection(section.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                            isVisible 
                              ? 'bg-green-50 hover:bg-green-100 border border-green-200' 
                              : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 opacity-60'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg ${section.color} flex items-center justify-center`}>
                            <Icon size={16} className="text-white" />
                          </div>
                          <span className={`font-medium flex-1 text-left ${isVisible ? 'text-gray-800' : 'text-gray-500 line-through'}`}>
                            {section.label}
                          </span>
                          {isVisible ? (
                            <Eye size={18} className="text-green-600" />
                          ) : (
                            <EyeOff size={18} className="text-gray-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <div className="px-4 py-2 bg-gray-50 border-t border-gray-200 flex gap-2">
                    <button
                      onClick={() => setVisibleSections({ activities: true, movies: true, dining: true, food: true, hotel: true, gamecards: true })}
                      className="flex-1 text-xs font-medium text-purple-600 hover:text-purple-800 py-1.5"
                    >
                      Show All
                    </button>
                    <button
                      onClick={() => setVisibleSections({ activities: false, movies: false, dining: false, food: false, hotel: false, gamecards: false })}
                      className="flex-1 text-xs font-medium text-gray-500 hover:text-gray-700 py-1.5"
                    >
                      Hide All
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Content Sections - Conditionally rendered based on visibility */}
            {/* Order: Activities → Movies → Events/Dining → Food & Bev → Hotel → Game Cards */}
            {visibleSections.activities && <ActivitiesSection />}
            {visibleSections.movies && <MoviesSection />}
            {visibleSections.dining && <DiningSection />}
            {visibleSections.food && <FoodSection />}
            {visibleSections.hotel && <HotelSection />}
            {visibleSections.gamecards && <GameCardSection />}
            
            {/* Bottom Padding */}
            <div className="h-4"></div>
          </div>
          
          {/* RIGHT: Your Experience - Fixed width sidebar with proper overflow */}
          <div className="w-[420px] min-w-[420px] max-w-[420px] bg-white border-l-4 border-purple-300 flex flex-col relative z-10 shadow-2xl">
            {/* Drag Handle for Repositioning */}
            <div className="h-1 bg-purple-400 hover:bg-purple-600 cursor-move transition-colors flex-shrink-0" title="Drag to resize"></div>
            
            {/* Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {/* Timeline */}
              <TimelinePanel />
              
              {/* Conflicts */}
              <ConflictsPanel />
              
              {/* Cart Summary */}
              <CartSummary />
              
              {/* Suggestions */}
              <SuggestionsPanel />
              
              {/* Bottom padding for smooth scrolling */}
              <div className="h-6"></div>
            </div>
            
            {/* Checkout Button (Always Visible at Bottom) */}
            <div className="flex-shrink-0 bg-white border-t-2 border-purple-300 p-4 shadow-xl">
              <CheckoutButton />
            </div>
          </div>
        </div>
      </div>
      
      {/* Modals */}
      {activeModal === 'cinema_seats' && selectedMovie && (
        <CinemaSeatPickerModal
          movie={selectedMovie}
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'checkout' && (
        <CheckoutModal
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'date_picker' && (
        <DatePickerModal
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'guest_manager' && (
        <GuestManagerModal
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'waiver_sign' && (
        <WaiverSignModal
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'promo_code' && (
        <PromoCodeModal
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'resource_assignment' && (
        <ResourceAssignmentModal
          item={cartItems[0]} // TODO: Pass actual selected item
          onClose={() => setActiveModal(null)}
        />
      )}
      
      {activeModal === 'check_in' && (
        <CheckInModal
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}

