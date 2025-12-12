'use client';

import React, { useState } from 'react';
import { Calendar, Users, ShoppingCart, MapPin, ChevronDown, Mic } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import { FloatingAIChatbot } from './FloatingAIChatbot';

export default function HeaderBar() {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  
  const { 
    guests, 
    dateRange, 
    cartItems, 
    total, 
    selectedLocation, 
    availableLocations, 
    setSelectedLocation, 
    selectedBrand,
    availableBrands,
    setSelectedBrand,
    setActiveModal 
  } = useExperienceBuilderStore();
  
  const totalDays = Math.ceil(
    (new Date(dateRange.endDate).getTime() - new Date(dateRange.startDate).getTime()) / 
    (1000 * 60 * 60 * 24)
  ) + 1;
  
  const totalGuests = guests.length || 2;
  
  return (
    <>
    <div className="h-20 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm fixed top-0 left-0 right-0 z-50">
      {/* Left Side: Brand Selection */}
      <div className="flex items-center gap-6">
        {/* Brand Dropdown - No Label */}
        <div className="relative z-50">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="px-4 py-2.5 pr-10 bg-white border-2 border-gray-300 rounded-lg hover:border-purple-400 hover:shadow-md transition-all font-medium text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-400 min-w-[200px]"
          >
            {availableBrands.map((brand) => (
              <option key={brand} value={brand}>
                {brand === 'all' ? '🌟 All Brands' : `🎉 ${brand}`}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
        </div>
      </div>
      
      {/* Date, Guest & Location Info */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setActiveModal('date_picker')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg hover:border-purple-400 hover:shadow-md transition-all"
        >
          <Calendar size={16} className="text-purple-600" />
          <span className="font-medium text-gray-900">
            {new Date(dateRange.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            {' - '}
            {new Date(dateRange.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
          <span className="text-gray-500">({totalDays} {totalDays === 1 ? 'day' : 'days'})</span>
        </button>
        
        <button 
          onClick={() => setActiveModal('guest_manager')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all"
        >
          <Users size={16} className="text-blue-600" />
          <span className="font-medium text-gray-900">
            {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
          </span>
          {guests.length > 0 && (
            <span className="ml-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-bold rounded-full">
              ✓
            </span>
          )}
        </button>
        
        {/* Location Dropdown */}
        <div className="relative z-50">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600 z-10" size={16} />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="pl-10 pr-10 py-2 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg hover:border-green-400 hover:shadow-md transition-all font-medium text-gray-900 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              {availableLocations.map((location) => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-600 pointer-events-none" size={16} />
          </div>
        </div>
      </div>
      
      {/* AI Voice Assistant & Cart */}
      <div className="flex items-center gap-4">
        {/* AI Voice Button - ACTIVE AND PROMINENT */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('🚀 AI Assistant clicked!', { isAIChatOpen, event: e });
            const newState = !isAIChatOpen;
            console.log('🔄 Setting isAIChatOpen to:', newState);
            setIsAIChatOpen(newState);
          }}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 relative ${
            isAIChatOpen 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 animate-pulse' 
              : 'bg-gradient-to-r from-purple-600 to-indigo-600'
          }`}
          style={{ zIndex: 1000 }}
          title="AI Voice Assistant - Click to chat!"
        >
          <Mic size={20} className={isAIChatOpen ? 'animate-bounce' : ''} />
          <span className="text-base">AI Assistant</span>
          {!isAIChatOpen && (
            <span className="ml-1 text-xs bg-white/30 px-2 py-0.5 rounded-full">Click me!</span>
          )}
        </button>
        
        <div className="text-right">
          <div className="text-sm text-gray-500">Your Trip</div>
          <div className="text-2xl font-bold text-purple-600">
            ${total.toFixed(2)}
          </div>
        </div>
        <div className="relative">
          <ShoppingCart size={28} className="text-gray-700" />
          {cartItems.length > 0 && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
              {cartItems.length}
            </div>
          )}
        </div>
      </div>
    </div>
    
    {/* Floating AI Chatbot - Controlled by header button */}
    {isAIChatOpen && (
      <>
        {console.log('✅ Rendering FloatingAIChatbot, isAIChatOpen:', isAIChatOpen)}
        <FloatingAIChatbot 
          isOpen={isAIChatOpen}
          onClose={() => {
            console.log('🔴 Closing AI Chat');
            setIsAIChatOpen(false);
          }}
        />
      </>
    )}
    </>
  );
}

