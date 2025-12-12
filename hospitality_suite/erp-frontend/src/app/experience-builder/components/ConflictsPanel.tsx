'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

export default function ConflictsPanel() {
  const { conflicts } = useExperienceBuilderStore();
  
  if (conflicts.length === 0) return null;
  
  return (
    <div className="p-6 border-b border-gray-200 bg-yellow-50">
      <div className="flex items-center gap-3 mb-4">
        <AlertTriangle size={24} className="text-yellow-600" />
        <h3 className="text-lg font-bold text-yellow-900">
          Scheduling Conflicts ({conflicts.length})
        </h3>
      </div>
      
      <div className="space-y-3">
        {conflicts.map((conflict) => (
          <div 
            key={conflict.id}
            className={`bg-white rounded-lg p-4 border-2 ${
              conflict.severity === 'high' 
                ? 'border-red-300' 
                : conflict.severity === 'medium'
                ? 'border-yellow-300'
                : 'border-blue-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle 
                size={20} 
                className={
                  conflict.severity === 'high' 
                    ? 'text-red-600' 
                    : conflict.severity === 'medium'
                    ? 'text-yellow-600'
                    : 'text-blue-600'
                }
              />
              <div className="flex-1">
                <div className="font-medium text-sm mb-1">{conflict.message}</div>
                {conflict.suggestedFix && (
                  <div className="text-xs text-gray-600 mb-2">
                    💡 Suggestion: {conflict.suggestedFix}
                  </div>
                )}
                {conflict.autoFixAction && (
                  <button
                    onClick={conflict.autoFixAction}
                    className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                  >
                    Auto-Fix
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

