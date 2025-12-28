'use client';

import React, { useState, useMemo } from 'react';
import { GamepadIcon, Plus, Minus, Users, Clock, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

// Activity category configuration
const ACTIVITY_CATEGORIES = [
  { id: 'all', label: 'All Activities', icon: '🎮', color: 'bg-gray-600' },
  { id: 'bowling', label: 'Bowling', icon: '🎳', color: 'bg-orange-500' },
  { id: 'laser', label: 'Laser Tag', icon: '🔫', color: 'bg-red-500' },
  { id: 'vr', label: 'VR Experiences', icon: '🥽', color: 'bg-purple-500' },
  { id: 'axe', label: 'Axe Throwing', icon: '🪓', color: 'bg-amber-600' },
];

// Activity category images for the reel display
const categoryImages: Record<string, string> = {
  'bowling': 'https://images.pexels.com/photos/4691567/pexels-photo-4691567.jpeg',
  'axe': 'https://images.pexels.com/photos/6692019/pexels-photo-6692019.jpeg',
  'laser': 'https://images.pexels.com/photos/4691567/pexels-photo-4691567.jpeg',
  'vr': 'https://images.pexels.com/photos/8721318/pexels-photo-8721318.jpeg',
};

export default function ActivitiesSection() {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  const [selectedDate] = useState(new Date(dateRange.startDate));
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [guestCounts, setGuestCounts] = useState<Record<string, number>>({
    'bowling-regular': 4,
    'bowling-vip': 6,
    'bowling-cosmic': 4,
    'axe-standard': 6,
    'axe-tournament': 8,
    'laser-classic': 8,
    'laser-extreme': 10,
    'vr-adventure': 2,
    'vr-racing': 2,
  });
  
  const activities = [
    // BOWLING OPTIONS
    {
      id: 'bowling-regular',
      name: 'Regular Bowling',
      icon: '🎳',
      category: 'bowling',
      price: 60,
      pricePerPerson: 15,
      duration: 120,
      capacity: 6,
      description: '2 hours • Standard lanes',
      rating: 4.8,
      features: ['Standard lanes', 'Up to 6 people', 'Shoe rental included'],
      slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'],
    },
    {
      id: 'bowling-vip',
      name: 'VIP Bowling',
      icon: '🎳',
      category: 'bowling',
      price: 120,
      pricePerPerson: 20,
      duration: 120,
      capacity: 8,
      description: '2 hours • VIP lanes with bottle service',
      rating: 4.9,
      features: ['VIP lanes', 'Private seating', 'Bottle service', 'Up to 8 people'],
      slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'],
    },
    {
      id: 'bowling-cosmic',
      name: 'Cosmic Bowling',
      icon: '🌟',
      category: 'bowling',
      price: 80,
      pricePerPerson: 20,
      duration: 120,
      capacity: 6,
      description: '2 hours • Black lights, music & effects',
      rating: 4.9,
      features: ['Glow-in-dark lanes', 'DJ music', 'Light show', 'Up to 6 people'],
      slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM'],
    },
    // AXE THROWING
    {
      id: 'axe-standard',
      name: 'Axe Throwing',
      icon: '🪓',
      category: 'axe',
      price: 80,
      pricePerPerson: 20,
      duration: 60,
      capacity: 8,
      description: '1 hour session • Expert coaching',
      rating: 4.7,
      features: ['2 throwing lanes', 'Safety training', 'Expert coach'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'],
    },
    {
      id: 'axe-tournament',
      name: 'Axe Tournament',
      icon: '🏆',
      category: 'axe',
      price: 150,
      pricePerPerson: 25,
      duration: 90,
      capacity: 12,
      description: '90 min • Competitive tournament format',
      rating: 4.8,
      features: ['4 throwing lanes', 'Tournament brackets', 'Prizes'],
      slots: ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'],
    },
    // LASER TAG
    {
      id: 'laser-classic',
      name: 'Laser Tag',
      icon: '🔫',
      category: 'laser',
      price: 60,
      pricePerPerson: 12,
      duration: 45,
      capacity: 12,
      description: '2 games • Classic arena',
      rating: 4.6,
      features: ['Multi-level arena', 'Team or FFA', '2 games'],
      slots: ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '5:00 PM', '7:00 PM', '9:00 PM'],
    },
    {
      id: 'laser-extreme',
      name: 'Extreme Laser Tag',
      icon: '⚡',
      category: 'laser',
      price: 100,
      pricePerPerson: 20,
      duration: 60,
      capacity: 16,
      description: '3 games • Fog, lasers & missions',
      rating: 4.9,
      features: ['Premium arena', 'Special effects', 'Mission modes'],
      slots: ['11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM', '9:00 PM'],
    },
    // VR EXPERIENCES
    {
      id: 'vr-adventure',
      name: 'VR Adventure',
      icon: '🥽',
      category: 'vr',
      price: 35,
      pricePerPerson: 35,
      duration: 30,
      capacity: 4,
      description: '30 min • Epic VR worlds',
      rating: 4.8,
      features: ['Premium headsets', 'Full body tracking', 'Multiplayer co-op'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
    },
    {
      id: 'vr-racing',
      name: 'VR Racing',
      icon: '🏎️',
      category: 'vr',
      price: 45,
      pricePerPerson: 45,
      duration: 30,
      capacity: 4,
      description: '30 min • Racing simulators',
      rating: 4.7,
      features: ['Motion simulators', 'Force feedback', 'Real tracks'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
    },
  ];

  // Filter activities by selected category
  const filteredActivities = useMemo(() => {
    if (selectedCategory === 'all') return activities;
    return activities.filter(a => a.category === selectedCategory);
  }, [selectedCategory]);
  
  const handleGuestChange = (activityId: string, delta: number, maxCapacity: number) => {
    setGuestCounts(prev => ({
      ...prev,
      [activityId]: Math.max(1, Math.min(maxCapacity, (prev[activityId] || 2) + delta))
    }));
  };
  
  const handleAddActivity = (activity: typeof activities[0], timeSlot: string) => {
    const guestCount = guestCounts[activity.id] || 2;
    const pricePerPerson = activity.pricePerPerson || activity.price / 4;
    const totalPrice = pricePerPerson * guestCount;
    
    addToCart({
      type: 'activity',
      category: activity.id,
      title: activity.name,
      date: selectedDate,
      time: timeSlot,
      duration: activity.duration,
      durationUnit: 'minutes',
      quantity: guestCount,
      unitPrice: pricePerPerson,
      totalPrice: totalPrice,
      resourceId: `${activity.id}-${timeSlot}`,
      details: {
        icon: activity.icon,
        description: activity.description,
      },
    });
    
    toast.success(`Added ${activity.name} at ${timeSlot} for ${guestCount} ${guestCount === 1 ? 'guest' : 'guests'}!`);
  };

  const scrollContainer = React.useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  return (
    <div id="section-activities" className="bg-white rounded-xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <GamepadIcon size={24} className="text-green-600" />
          <h2 className="text-2xl font-bold">Activities & Experiences</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">{filteredActivities.length} experiences</span>
          <div className="flex gap-2">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 flex items-center justify-center bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 flex items-center justify-center bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Category Tags - Mini Carousel at Top */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-thin scrollbar-thumb-green-200">
        {ACTIVITY_CATEGORIES.map(cat => {
          const count = cat.id === 'all' 
            ? activities.length 
            : activities.filter(a => a.category === cat.id).length;
          const isSelected = selectedCategory === cat.id;
          
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                isSelected
                  ? `${cat.color} text-white shadow-lg scale-105`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              <span className="text-lg">{cat.icon}</span>
              <span>{cat.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                isSelected ? 'bg-white/20' : 'bg-gray-200'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
      
      {/* Horizontal Scroll Reel - Movie Style */}
      <div 
        ref={scrollContainer}
        className="flex gap-5 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-green-300 scrollbar-track-gray-100 scroll-smooth"
      >
        {filteredActivities.map(activity => {
          const guestCount = guestCounts[activity.id] || 2;
          const pricePerPerson = activity.pricePerPerson || activity.price / 4;
          const totalPrice = pricePerPerson * guestCount;
          const categoryImage = categoryImages[activity.category] || categoryImages['bowling'];
          
          return (
            <div 
              key={activity.id} 
              className="flex-shrink-0 w-80 bg-gradient-to-br from-gray-50 to-white rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-green-300 group"
            >
              {/* Activity Image/Header - Like Movie Poster */}
              <div className="h-44 relative overflow-hidden bg-gradient-to-br from-green-400 to-emerald-600">
                <img
                  src={categoryImage}
                  alt={activity.name}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                
                {/* Large Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                    {activity.icon}
                  </span>
                </div>
                
                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-black/80 rounded-lg px-3 py-1 flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-bold text-sm">{activity.rating}</span>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute top-3 left-3 bg-white/90 rounded-lg px-3 py-1 flex items-center gap-1">
                  <Clock size={14} className="text-gray-700" />
                  <span className="font-bold text-sm">{activity.duration} min</span>
                </div>
                
                {/* Price Badge */}
                <div className="absolute bottom-3 right-3 bg-green-600/95 rounded-lg px-3 py-1.5">
                  <span className="text-white font-bold text-lg">${pricePerPerson}</span>
                  <span className="text-green-100 text-xs">/person</span>
                </div>
              </div>
              
              {/* Activity Info */}
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 truncate group-hover:text-green-600 transition-colors" title={activity.name}>
                  {activity.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
                
                {/* Feature Pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {activity.features.slice(0, 3).map((feature, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-[10px] font-medium border border-green-100"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Time Slots Grid */}
                <div className="mb-4">
                  <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1">
                    <Clock size={12} />
                    Select Time
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {activity.slots.slice(0, 8).map((time) => (
                      <button
                        key={time}
                        onClick={() => handleAddActivity(activity, time)}
                        className="px-2 py-2 bg-gray-100 hover:bg-green-600 hover:text-white rounded-lg text-[11px] font-semibold transition-all active:scale-95"
                      >
                        {time.replace(' AM', 'a').replace(' PM', 'p')}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Guest Count Controls - Below Time Slots */}
                <div className="border-t border-gray-100 pt-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-gray-100 rounded-xl p-1">
                        <button
                          onClick={() => handleGuestChange(activity.id, -1, activity.capacity)}
                          disabled={guestCount <= 1}
                          className="w-9 h-9 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-red-50 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 border border-gray-200"
                        >
                          <Minus size={16} />
                        </button>
                        
                        <div className="flex items-center gap-1.5 px-3">
                          <Users size={16} className="text-green-600" />
                          <span className="text-lg font-bold text-gray-900 min-w-[2ch] text-center">
                            {guestCount}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => handleGuestChange(activity.id, 1, activity.capacity)}
                          disabled={guestCount >= activity.capacity}
                          className="w-9 h-9 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-green-50 hover:text-green-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95 border border-gray-200"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      <span className="text-xs text-gray-500">
                        max {activity.capacity}
                      </span>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-xl font-bold text-green-600">
                        ${totalPrice.toFixed(0)}
                      </div>
                      <div className="text-[10px] text-gray-500">
                        total for {guestCount}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Scroll Hint */}
      <div className="mt-3 text-center text-sm text-gray-400 flex items-center justify-center gap-2">
        <ChevronLeft size={16} />
        Scroll to see more activities
        <ChevronRight size={16} />
      </div>
    </div>
  );
}
