'use client';

import React from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

export default function SuggestionsPanel() {
  const { suggestions } = useExperienceBuilderStore();
  
  if (suggestions.length === 0) return null;
  
  return (
    <div className="p-6 border-b border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles size={24} className="text-yellow-600" />
        <h3 className="text-lg font-bold">Smart Suggestions</h3>
      </div>
      
      <div className="space-y-3">
        {suggestions.slice(0, 3).map((suggestion) => (
          <div 
            key={suggestion.id}
            className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                {suggestion.type === 'package_upgrade' ? (
                  <TrendingUp size={18} className="text-purple-600" />
                ) : (
                  <Sparkles size={18} className="text-yellow-600" />
                )}
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm mb-1">{suggestion.title}</div>
                <div className="text-xs text-gray-600 mb-2">{suggestion.description}</div>
                {suggestion.savings && suggestion.savings > 0 && (
                  <div className="text-xs text-green-600 font-bold mb-2">
                    💰 Save ${suggestion.savings.toFixed(2)}
                  </div>
                )}
                <button className="text-xs bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

