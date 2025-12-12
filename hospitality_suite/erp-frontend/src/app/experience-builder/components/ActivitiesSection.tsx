'use client';

import React, { useState } from 'react';
import { GamepadIcon, Plus, Minus, Users, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

export default function ActivitiesSection() {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  const [selectedDate, setSelectedDate] = useState(new Date(dateRange.startDate));
  const [selectedActivityIndex, setSelectedActivityIndex] = useState(0);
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
    // BOWLING OPTIONS - Multiple lane types
    {
      id: 'bowling-regular',
      name: 'Regular Bowling',
      icon: '🎳',
      price: 60,
      pricePerPerson: 15,
      duration: 120,
      capacity: 6,
      description: '2 hours • Standard lanes',
      features: ['Standard lanes', 'Up to 6 people', 'Shoe rental included'],
      slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'],
    },
    {
      id: 'bowling-vip',
      name: 'VIP Bowling',
      icon: '🎳',
      price: 120,
      pricePerPerson: 20,
      duration: 120,
      capacity: 8,
      description: '2 hours • VIP lanes with bottle service',
      features: ['VIP lanes', 'Private seating', 'Bottle service', 'Up to 8 people', 'Premium shoes'],
      slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'],
    },
    {
      id: 'bowling-cosmic',
      name: 'Cosmic Bowling',
      icon: '🌟',
      price: 80,
      pricePerPerson: 20,
      duration: 120,
      capacity: 6,
      description: '2 hours • Black lights, music & effects',
      features: ['Glow-in-dark lanes', 'DJ music', 'Light show', 'Up to 6 people', 'Premium shoes'],
      slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM', '11:00 PM', '12:00 AM'],
    },
    
    // AXE THROWING OPTIONS
    {
      id: 'axe-standard',
      name: 'Axe Throwing',
      icon: '🪓',
      price: 80,
      pricePerPerson: 20,
      duration: 60,
      capacity: 8,
      description: '1 hour session • Expert coaching',
      features: ['2 throwing lanes', 'Safety training', 'Expert coach', 'Up to 8 people'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'],
    },
    {
      id: 'axe-tournament',
      name: 'Axe Tournament',
      icon: '🏆',
      price: 150,
      pricePerPerson: 25,
      duration: 90,
      capacity: 12,
      description: '90 min • Competitive tournament format',
      features: ['4 throwing lanes', 'Tournament brackets', 'Prizes', 'Professional scoring', 'Up to 12 people'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM', '9:00 PM'],
    },
    
    // LASER TAG OPTIONS
    {
      id: 'laser-classic',
      name: 'Laser Tag',
      icon: '🔫',
      price: 60,
      pricePerPerson: 12,
      duration: 45,
      capacity: 12,
      description: '2 games • Classic arena',
      features: ['Multi-level arena', 'Team or FFA', '2 games', 'Up to 12 players'],
      slots: ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '5:00 PM', '7:00 PM', '9:00 PM'],
    },
    {
      id: 'laser-extreme',
      name: 'Extreme Laser Tag',
      icon: '⚡',
      price: 100,
      pricePerPerson: 20,
      duration: 60,
      capacity: 16,
      description: '3 games • Fog, lasers & missions',
      features: ['Premium arena', 'Special effects', 'Mission modes', '3 games', 'Up to 16 players'],
      slots: ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '5:00 PM', '7:00 PM', '9:00 PM'],
    },
    
    // VR EXPERIENCES
    {
      id: 'vr-adventure',
      name: 'VR Adventure',
      icon: '🥽',
      price: 35,
      pricePerPerson: 35,
      duration: 30,
      capacity: 4,
      description: '30 min • Epic VR worlds',
      features: ['Premium headsets', 'Full body tracking', 'Multiplayer co-op', 'Up to 4 players'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
    },
    {
      id: 'vr-racing',
      name: 'VR Racing',
      icon: '🏎️',
      price: 45,
      pricePerPerson: 45,
      duration: 30,
      capacity: 4,
      description: '30 min • Racing simulators',
      features: ['Motion simulators', 'Force feedback', 'Real tracks', '4 simulators available'],
      slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
    },
  ];
  
  const handleGuestChange = (activityId: string, delta: number) => {
    setGuestCounts(prev => ({
      ...prev,
      [activityId]: Math.max(1, Math.min(20, prev[activityId] + delta))
    }));
  };
  
  const handleAddActivity = (activity: typeof activities[0], timeSlot: string) => {
    const guestCount = guestCounts[activity.id];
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
    
    toast.success(`Added ${activity.name} at ${timeSlot} for ${guestCount} ${guestCount === 1 ? 'person' : 'people'}!`);
  };
  
  const selectedActivity = activities[selectedActivityIndex];
  const guestCount = guestCounts[selectedActivity.id];
  const pricePerPerson = selectedActivity.pricePerPerson || selectedActivity.price / 4;
  const totalPrice = pricePerPerson * guestCount;
  const maxCapacity = selectedActivity.capacity || 20;

  const nextActivity = () => {
    setSelectedActivityIndex((prev) => (prev + 1) % activities.length);
  };

  const prevActivity = () => {
    setSelectedActivityIndex((prev) => (prev - 1 + activities.length) % activities.length);
  };

  return (
    <div id="section-activities" className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <GamepadIcon size={24} className="text-green-600" />
          <h2 className="text-2xl font-bold">Activities</h2>
        </div>
        <div className="text-sm text-gray-500">
          {selectedActivityIndex + 1} of {activities.length}
        </div>
      </div>
      
      {/* Activity Carousel */}
      <div className="border-2 border-gray-200 rounded-xl p-6 bg-gradient-to-br from-white to-gray-50 shadow-lg">
        {/* Carousel Navigation */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={prevActivity}
            className="w-12 h-12 flex items-center justify-center bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            title="Previous activity"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Activity Thumbnails Carousel */}
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {activities.map((activity, idx) => (
                <button
                  key={activity.id}
                  onClick={() => setSelectedActivityIndex(idx)}
                  className={`flex-shrink-0 px-4 py-3 rounded-xl font-bold transition-all ${
                    idx === selectedActivityIndex
                      ? 'bg-green-600 text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-2xl mb-1">{activity.icon}</div>
                  <div className="text-xs whitespace-nowrap">{activity.name}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={nextActivity}
            className="w-12 h-12 flex items-center justify-center bg-green-600 text-white rounded-full hover:bg-green-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            title="Next activity"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Selected Activity Details */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4 flex-1">
            <div className="text-6xl">{selectedActivity.icon}</div>
            <div className="flex-1">
              <h3 className="font-bold text-2xl mb-2">{selectedActivity.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{selectedActivity.description}</p>
              
              {/* Features List */}
              {selectedActivity.features && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {selectedActivity.features.map((feature, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              )}
              
              {/* Info Tags */}
              <div className="flex flex-wrap gap-3 text-sm">
                <div className="flex items-center gap-1 text-gray-600">
                  <Clock size={14} />
                  <span className="font-medium">{selectedActivity.duration} min</span>
                </div>
                {selectedActivity.capacity && (
                  <div className="flex items-center gap-1 text-gray-600">
                    <Users size={14} />
                    <span className="font-medium">Max {selectedActivity.capacity} people</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-green-600 font-bold">
                  💵 ${pricePerPerson}/person
                </div>
              </div>
            </div>
          </div>
          
          {/* Guest Count Selector */}
          <div className="flex flex-col items-end gap-2 ml-4">
            <div className="flex items-center gap-3 bg-white rounded-xl p-2 border-2 border-gray-300 shadow-sm">
              <button
                onClick={() => handleGuestChange(selectedActivity.id, -1)}
                disabled={guestCount <= 1}
                className="w-10 h-10 flex items-center justify-center bg-white border-2 border-gray-300 rounded-lg hover:bg-red-50 hover:border-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
              >
                <Minus size={20} className="text-gray-700" />
              </button>
              
              <div className="flex items-center gap-2 px-3">
                <Users size={24} className="text-green-600" />
                <span className="text-2xl font-bold text-gray-900 min-w-[3ch] text-center">
                  {guestCount}
                </span>
              </div>
              
              <button
                onClick={() => handleGuestChange(selectedActivity.id, 1)}
                disabled={guestCount >= maxCapacity}
                className="w-10 h-10 flex items-center justify-center bg-white border-2 border-gray-300 rounded-lg hover:bg-green-50 hover:border-green-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all active:scale-95"
              >
                <Plus size={20} className="text-gray-700" />
              </button>
            </div>
            
            <div className="text-3xl font-bold text-green-600">
              ${totalPrice.toFixed(0)}
            </div>
            <div className="text-xs text-gray-500 font-medium">
              ${pricePerPerson}/person × {guestCount}
            </div>
          </div>
        </div>
        
        {/* Time Slots - Only for Selected Activity */}
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Clock size={16} />
            Available Time Slots
          </div>
          <div className="grid grid-cols-4 gap-2">
            {selectedActivity.slots.map(slot => (
              <button
                key={slot}
                onClick={() => handleAddActivity(selectedActivity, slot)}
                className="px-4 py-3 bg-gray-100 hover:bg-green-600 hover:text-white rounded-lg text-sm font-bold transition-all active:scale-95 shadow-sm hover:shadow-md"
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Hint */}
      <div className="mt-4 text-center text-sm text-gray-500">
        💡 Use arrows or click activity cards to browse
      </div>
    </div>
  );
}


