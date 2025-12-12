'use client';

import React from 'react';
import { Building2, ChevronDown } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

export default function BrandFilter() {
  const { selectedBrand, availableBrands, setSelectedBrand } = useExperienceBuilderStore();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg">Select Brand</h3>
          <p className="text-sm text-gray-600">Choose your entertainment venue</p>
        </div>
      </div>

      <div className="relative">
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full px-4 py-3 pr-10 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 appearance-none cursor-pointer text-base font-medium bg-white hover:border-purple-400 transition-colors"
        >
          {availableBrands.map((brand) => (
            <option key={brand} value={brand}>
              {brand === 'all' ? '🌟 All Brands' : `🎉 ${brand}`}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
      </div>

      {selectedBrand !== 'all' && (
        <div className="mt-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
          <p className="text-sm font-medium text-purple-900">
            ✨ Showing {selectedBrand} locations only
          </p>
        </div>
      )}
    </div>
  );
}









