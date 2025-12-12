'use client';

/**
 * AI Booking Section for Experience Builder
 * Adds natural language booking to the unified booking page
 */

import { AIBookingWidget } from '@/components/ai/AIBookingWidget';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import { Sparkles } from 'lucide-react';

export function AIBookingSection() {
  const addToCart = useExperienceBuilderStore((state) => state.addToCart);
  const selectedLocation = useExperienceBuilderStore((state) => state.selectedLocation);

  const handleBookingCreated = (bookingId: string) => {
    console.log('Booking created:', bookingId);
    
    // Optionally add to cart (if booking details are available)
    // For now, just show success message
    alert(`✅ Booking ${bookingId} created successfully!`);
  };

  return (
    <div className="mb-8">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">AI Booking Assistant</h2>
          <p className="text-gray-600">
            Just tell us what you want - we'll find it for you!
            {selectedLocation !== 'all' && (
              <span className="ml-2 text-green-600 font-medium">
                📍 {selectedLocation}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* AI Widget */}
      <AIBookingWidget 
        onBookingCreated={handleBookingCreated}
        location={selectedLocation}
      />

      {/* Divider */}
      <div className="mt-8 mb-8 flex items-center gap-4">
        <div className="flex-1 h-px bg-gray-200"></div>
        <span className="text-sm text-gray-400">Or browse activities below</span>
        <div className="flex-1 h-px bg-gray-200"></div>
      </div>
    </div>
  );
}


