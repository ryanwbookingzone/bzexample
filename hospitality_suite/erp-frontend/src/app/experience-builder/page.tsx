'use client';

/**
 * 🌟 ULTIMATE EXPERIENCE BUILDER
 * The ONE page where guests book EVERYTHING
 * 
 * Cinema + Guest Experience + Unified Schedule + Unified POS = ONE SCREEN
 */

import React, { useEffect } from 'react';
import { 
  Calendar, Film, Hotel, Utensils, GamepadIcon, ShoppingCart,
  Users, DollarSign, Sparkles, Search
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

export default function ExperienceBuilderPage() {
  const {
    activeModal,
    selectedMovie,
    setActiveModal,
    addToCart,
    cartItems,
  } = useExperienceBuilderStore();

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
      
      <div className="min-h-screen bg-gray-50 pt-20">
        {/* Header Bar - Fixed at top */}
        <HeaderBar />
        
        {/* Main Content - Split View with Resizable Panels */}
        <div className="flex h-[calc(100vh-80px)] relative z-0">
          {/* LEFT: Browse & Add (Flexible width) */}
          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6 relative z-0">
            {/* FULL Unified POS System - COMPLETE INTEGRATION! */}
            <FullPOSSection />
            
            {/* Content Sections */}
            <MoviesSection />
            <HotelSection />
            <ActivitiesSection />
            <DiningSection />
            <FoodSection />
            <GameCardSection />
            
            {/* Bottom Padding */}
            <div className="h-20"></div>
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

