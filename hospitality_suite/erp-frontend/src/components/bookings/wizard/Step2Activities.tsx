'use client';

import { useState } from 'react';
import { Check, Clock, Users, DollarSign } from 'lucide-react';
import type { BookingData } from './BookingWizard';

// Mock activities (replace with real API call to Frappe)
const MOCK_ACTIVITIES = [
  {
    id: 'bowling-1hr',
    name: 'Bowling Lane (1 Hour)',
    description: 'Reserve a private bowling lane for your group',
    priceType: 'per_hour' as const,
    basePrice: 40.00,
    duration: 60,
    minGuests: 1,
    maxGuests: 6,
    category: 'Bowling',
    imageUrl: '/images/bowling.jpg',
  },
  {
    id: 'skating-2hr',
    name: 'Roller Skating Session',
    description: '2 hours of unlimited skating fun',
    priceType: 'per_person' as const,
    basePrice: 15.00,
    duration: 120,
    minGuests: 1,
    maxGuests: 50,
    category: 'Skating',
    imageUrl: '/images/skating.jpg',
  },
  {
    id: 'arcade-25',
    name: 'Arcade Game Card ($25)',
    description: '220 game credits',
    priceType: 'flat' as const,
    basePrice: 25.00,
    duration: 0,
    minGuests: 1,
    maxGuests: 100,
    category: 'Arcade',
    imageUrl: '/images/arcade.jpg',
  },
  {
    id: 'lasertag',
    name: 'Laser Tag Mission',
    description: '15-minute adrenaline-pumping laser tag battle',
    priceType: 'per_person' as const,
    basePrice: 12.00,
    duration: 15,
    minGuests: 2,
    maxGuests: 20,
    category: 'Laser Tag',
    imageUrl: '/images/lasertag.jpg',
  },
  {
    id: 'party-basic',
    name: 'Birthday Party Package',
    description: '2 hours + party room + pizza for 10 guests',
    priceType: 'flat' as const,
    basePrice: 299.00,
    duration: 120,
    minGuests: 10,
    maxGuests: 15,
    category: 'Party',
    imageUrl: '/images/party.jpg',
  },
];

export function Step2Activities({
  data,
  onUpdate,
}: {
  data: BookingData;
  onUpdate: (updates: Partial<BookingData>) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    data.activities.map(a => a.id)
  );

  const toggleActivity = (activity: typeof MOCK_ACTIVITIES[0]) => {
    const isSelected = selectedIds.includes(activity.id);
    
    if (isSelected) {
      // Remove
      setSelectedIds(selectedIds.filter(id => id !== activity.id));
      onUpdate({
        activities: data.activities.filter(a => a.id !== activity.id),
      });
    } else {
      // Add
      setSelectedIds([...selectedIds, activity.id]);
      onUpdate({
        activities: [
          ...data.activities,
          {
            id: activity.id,
            name: activity.name,
            priceType: activity.priceType,
            basePrice: activity.basePrice,
            duration: activity.duration,
            quantity: 1,
          },
        ],
      });
    }
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      Bowling: '🎳',
      Skating: '⛸️',
      Arcade: '🕹️',
      'Laser Tag': '🔫',
      Party: '🎉',
    };
    return icons[category] || '🎯';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Activities</h2>
        <p className="text-gray-600">Choose one or more activities for this booking</p>
      </div>

      {/* Selected Count */}
      {selectedIds.length > 0 && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <p className="text-purple-900 font-medium">
            {selectedIds.length} {selectedIds.length === 1 ? 'activity' : 'activities'} selected
          </p>
        </div>
      )}

      {/* Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_ACTIVITIES.map((activity) => {
          const isSelected = selectedIds.includes(activity.id);

          return (
            <button
              key={activity.id}
              onClick={() => toggleActivity(activity)}
              className={`text-left bg-white border-2 rounded-lg p-4 transition-all ${
                isSelected
                  ? 'border-purple-600 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{getCategoryIcon(activity.category)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{activity.name}</h3>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                  </div>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  {activity.duration > 0 && (
                    <span className="flex items-center gap-1 text-gray-600">
                      <Clock className="h-4 w-4" />
                      {activity.duration} min
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-gray-600">
                    <Users className="h-4 w-4" />
                    {activity.minGuests}-{activity.maxGuests}
                  </span>
                </div>
                <div className="flex items-center gap-1 font-bold text-purple-600">
                  <DollarSign className="h-5 w-5" />
                  <span className="text-lg">{activity.basePrice.toFixed(2)}</span>
                  <span className="text-xs text-gray-500 ml-1">
                    {activity.priceType === 'per_hour' && '/hr'}
                    {activity.priceType === 'per_person' && '/person'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedIds.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>Select at least one activity to continue</p>
        </div>
      )}
    </div>
  );
}

