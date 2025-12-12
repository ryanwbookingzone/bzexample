'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Plus, Clock, MapPin, TrendingUp, Package } from 'lucide-react';

interface Activity {
  id: string;
  name: string;
  category: string;
  suggestedStart: string;
  suggestedEnd: string;
  pricePerPerson: number;
  totalPrice: number;
  relevanceScore: number;
  reason: string;
  bufferTime: number;
  travelTime: number;
  icon: string;
  packageAvailable?: boolean;
  packageDiscount?: number;
}

interface SmartUpsellWidgetProps {
  currentBooking: {
    activityName: string;
    endTime: string;
    partySize: number;
  };
  onAddActivity: (activityId: string) => void;
}

export function SmartUpsellWidget({ currentBooking, onAddActivity }: SmartUpsellWidgetProps) {
  const [recommendations, setRecommendations] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);

  useEffect(() => {
    fetchRecommendations();
  }, [currentBooking]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/bookings/recommendations', {
      //   method: 'POST',
      //   body: JSON.stringify(currentBooking)
      // });
      // const data = await response.json();
      
      // Mock data for now
      const mockRecommendations: Activity[] = [
        {
          id: 'ACT-456',
          name: 'Laser Tag',
          category: 'Action',
          suggestedStart: '4:30 PM',
          suggestedEnd: '5:30 PM',
          pricePerPerson: 25.00,
          totalPrice: 100.00,
          relevanceScore: 85,
          reason: 'Perfect timing! Just 30 min after bowling ends',
          bufferTime: 30,
          travelTime: 5,
          icon: '🎯',
        },
        {
          id: 'ACT-789',
          name: 'Dinner at Sports Bar',
          category: 'Dining',
          suggestedStart: '5:00 PM',
          suggestedEnd: '6:30 PM',
          pricePerPerson: 20.00,
          totalPrice: 80.00,
          relevanceScore: 90,
          reason: 'Hungry after all that fun?',
          bufferTime: 60,
          travelTime: 3,
          icon: '🍕',
          packageAvailable: true,
          packageDiscount: 10.00,
        },
        {
          id: 'ACT-321',
          name: 'VR Experience',
          category: 'Gaming',
          suggestedStart: '4:45 PM',
          suggestedEnd: '5:45 PM',
          pricePerPerson: 30.00,
          totalPrice: 120.00,
          relevanceScore: 75,
          reason: 'Try something new! Walk to VR area (5 min)',
          bufferTime: 45,
          travelTime: 5,
          icon: '🥽',
        },
        {
          id: 'ACT-654',
          name: 'Arcade Game Credits',
          category: 'Gaming',
          suggestedStart: '4:15 PM',
          suggestedEnd: '5:15 PM',
          pricePerPerson: 15.00,
          totalPrice: 60.00,
          relevanceScore: 70,
          reason: 'Quick fun between activities',
          bufferTime: 15,
          travelTime: 2,
          icon: '🎮',
        },
        {
          id: 'ACT-987',
          name: 'Movie: Spider-Man',
          category: 'Cinema',
          suggestedStart: '6:00 PM',
          suggestedEnd: '8:15 PM',
          pricePerPerson: 12.00,
          totalPrice: 48.00,
          relevanceScore: 80,
          reason: 'End your day perfectly!',
          bufferTime: 120,
          travelTime: 10,
          icon: '🎬',
        },
      ];
      
      setRecommendations(mockRecommendations);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddActivity = (activityId: string) => {
    setSelectedActivities([...selectedActivities, activityId]);
    onAddActivity(activityId);
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 85) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-blue-600 bg-blue-100';
    return 'text-gray-600 bg-gray-100';
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-32 bg-gray-200 rounded-lg"></div>
        <div className="h-32 bg-gray-200 rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Keep the Fun Going!</h3>
          <p className="text-gray-600">Add another activity to your itinerary</p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((activity) => (
          <div
            key={activity.id}
            className={`
              relative bg-white rounded-xl p-6 border-2 transition-all hover:shadow-lg
              ${selectedActivities.includes(activity.id) 
                ? 'border-green-500 bg-green-50' 
                : 'border-gray-200 hover:border-indigo-300'
              }
            `}
          >
            {/* Relevance Badge */}
            <div className="absolute top-4 right-4">
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRelevanceColor(activity.relevanceScore)}`}>
                {activity.relevanceScore}% Match
              </span>
            </div>

            {/* Activity Icon & Name */}
            <div className="flex items-start gap-4 mb-4">
              <div className="text-4xl">{activity.icon}</div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 mb-1">{activity.name}</h4>
                <p className="text-sm text-gray-600">{activity.category}</p>
              </div>
            </div>

            {/* Reason */}
            <div className="mb-4 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
              <p className="text-sm text-indigo-800 font-medium">
                💡 {activity.reason}
              </p>
            </div>

            {/* Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Clock className="w-4 h-4 text-gray-500" />
                <span>{activity.suggestedStart} - {activity.suggestedEnd}</span>
                <span className="text-xs text-gray-500">
                  ({activity.bufferTime} min buffer)
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>{activity.travelTime} min walk</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <TrendingUp className="w-4 h-4 text-gray-500" />
                <span>${activity.pricePerPerson}/person × {currentBooking.partySize} = ${activity.totalPrice}</span>
              </div>
            </div>

            {/* Package Deal Badge */}
            {activity.packageAvailable && (
              <div className="mb-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-amber-600" />
                  <span className="text-sm font-semibold text-amber-800">
                    Bundle & Save ${activity.packageDiscount}!
                  </span>
                </div>
              </div>
            )}

            {/* Add Button */}
            <button
              onClick={() => handleAddActivity(activity.id)}
              disabled={selectedActivities.includes(activity.id)}
              className={`
                w-full py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2
                transition-all
                ${selectedActivities.includes(activity.id)
                  ? 'bg-green-500 text-white cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }
              `}
            >
              {selectedActivities.includes(activity.id) ? (
                <>
                  <span>✓ Added to Itinerary</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Add to Itinerary</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* "See All Activities" Link */}
      <div className="text-center">
        <button className="text-indigo-600 hover:text-indigo-700 font-medium">
          See All Activities →
        </button>
      </div>

      {/* Package Summary (if multiple activities added) */}
      {selectedActivities.length >= 2 && (
        <div className="mt-6 p-6 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-300">
          <div className="flex items-start gap-4">
            <Package className="w-8 h-8 text-amber-600" />
            <div className="flex-1">
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                🎉 Ultimate Day Pass Unlocked!
              </h4>
              <p className="text-gray-700 mb-4">
                You've added {selectedActivities.length} activities! Upgrade to VIP Pass for:
              </p>
              <ul className="space-y-1 mb-4 text-sm text-gray-700">
                <li>✓ Skip all lines</li>
                <li>✓ Priority seating at all venues</li>
                <li>✓ Free drinks & snacks</li>
                <li>✓ 15% off total price</li>
              </ul>
              <button className="px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700">
                Upgrade to VIP Pass (+$50)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

