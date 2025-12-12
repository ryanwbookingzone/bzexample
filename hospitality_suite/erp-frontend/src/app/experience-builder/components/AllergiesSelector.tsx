'use client';

import React, { useState } from 'react';
import { AlertTriangle, Plus, X, Check } from 'lucide-react';

export const COMMON_ALLERGENS = [
  { id: 'peanuts', name: 'Peanuts', icon: '🥜' },
  { id: 'tree_nuts', name: 'Tree Nuts', icon: '🌰' },
  { id: 'milk', name: 'Milk/Dairy', icon: '🥛' },
  { id: 'eggs', name: 'Eggs', icon: '🥚' },
  { id: 'fish', name: 'Fish', icon: '🐟' },
  { id: 'shellfish', name: 'Shellfish', icon: '🦐' },
  { id: 'soy', name: 'Soy', icon: '🫘' },
  { id: 'wheat', name: 'Wheat/Gluten', icon: '🌾' },
  { id: 'sesame', name: 'Sesame', icon: '🫘' },
];

interface AllergiesSelectorProps {
  selectedAllergies: string[];
  customAllergies: string[];
  onAllergiesChange: (allergies: string[]) => void;
  onCustomAllergiesChange: (customAllergies: string[]) => void;
  compact?: boolean;
}

export default function AllergiesSelector({
  selectedAllergies,
  customAllergies,
  onAllergiesChange,
  onCustomAllergiesChange,
  compact = false
}: AllergiesSelectorProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInput, setCustomInput] = useState('');

  const toggleAllergen = (allergenId: string) => {
    if (selectedAllergies.includes(allergenId)) {
      onAllergiesChange(selectedAllergies.filter(id => id !== allergenId));
    } else {
      onAllergiesChange([...selectedAllergies, allergenId]);
    }
  };

  const addCustomAllergy = () => {
    if (customInput.trim()) {
      onCustomAllergiesChange([...customAllergies, customInput.trim()]);
      setCustomInput('');
      setShowCustomInput(false);
    }
  };

  const removeCustomAllergy = (allergy: string) => {
    onCustomAllergiesChange(customAllergies.filter(a => a !== allergy));
  };

  const totalSelected = selectedAllergies.length + customAllergies.length;

  if (compact) {
    return (
      <div className="relative w-full">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all ${
            totalSelected > 0
              ? 'border-orange-300 bg-orange-50 text-orange-900'
              : 'border-gray-300 bg-white text-gray-700 hover:border-orange-300'
          }`}
        >
          <AlertTriangle size={16} className={totalSelected > 0 ? 'text-orange-600' : 'text-gray-400'} />
          <span className="text-sm font-medium">
            {totalSelected > 0 ? `${totalSelected} Allergies` : 'No Allergies'}
          </span>
        </button>

        {showDropdown && (
          <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border-2 border-gray-200 z-[60]">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">Allergies & Restrictions</h3>
                <button
                  onClick={() => setShowDropdown(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {COMMON_ALLERGENS.map(allergen => (
                  <button
                    key={allergen.id}
                    onClick={() => toggleAllergen(allergen.id)}
                    className={`w-full flex items-center gap-2 p-2.5 rounded-lg border-2 transition-all ${
                      selectedAllergies.includes(allergen.id)
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedAllergies.includes(allergen.id)
                        ? 'border-orange-500 bg-orange-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAllergies.includes(allergen.id) && (
                        <Check size={14} className="text-white" />
                      )}
                    </div>
                    <span className="text-xl flex-shrink-0">{allergen.icon}</span>
                    <span className="font-medium text-gray-900 text-sm truncate">{allergen.name}</span>
                  </button>
                ))}

                {customAllergies.map((allergy, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2.5 rounded-lg border-2 border-orange-500 bg-orange-50"
                  >
                    <div className="w-5 h-5 rounded border-2 border-orange-500 bg-orange-500 flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-white" />
                    </div>
                    <span className="flex-1 font-medium text-gray-900 text-sm truncate">{allergy}</span>
                    <button
                      onClick={() => removeCustomAllergy(allergy)}
                      className="text-red-500 hover:text-red-700 flex-shrink-0"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>

              {showCustomInput ? (
                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCustomAllergy()}
                    placeholder="Type custom allergy..."
                    className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={addCustomAllergy}
                      className="flex-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium text-sm"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowCustomInput(false);
                        setCustomInput('');
                      }}
                      className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowCustomInput(true)}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-orange-400 hover:text-orange-600 transition-all"
                >
                  <Plus size={14} />
                  <span className="font-medium text-sm">Add Custom Allergy</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Full version for modals/detailed forms
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle size={20} className="text-orange-600" />
        <h3 className="font-bold text-lg text-gray-900">Allergies & Dietary Restrictions</h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {COMMON_ALLERGENS.map(allergen => (
          <button
            key={allergen.id}
            onClick={() => toggleAllergen(allergen.id)}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
              selectedAllergies.includes(allergen.id)
                ? 'border-orange-500 bg-orange-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
              selectedAllergies.includes(allergen.id)
                ? 'border-orange-500 bg-orange-500'
                : 'border-gray-300'
            }`}>
              {selectedAllergies.includes(allergen.id) && (
                <Check size={16} className="text-white" />
              )}
            </div>
            <span className="text-2xl">{allergen.icon}</span>
            <span className="font-medium text-gray-900">{allergen.name}</span>
          </button>
        ))}
      </div>

      {customAllergies.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-gray-700">Custom Allergies:</h4>
          {customAllergies.map((allergy, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-3 rounded-lg border-2 border-orange-500 bg-orange-50"
            >
              <span className="flex-1 font-medium text-gray-900">{allergy}</span>
              <button
                onClick={() => removeCustomAllergy(allergy)}
                className="text-red-500 hover:text-red-700"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {showCustomInput ? (
        <div className="flex gap-2">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addCustomAllergy()}
            placeholder="Type custom allergy or restriction..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-base"
            autoFocus
          />
          <button
            onClick={addCustomAllergy}
            className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-bold"
          >
            Add
          </button>
          <button
            onClick={() => {
              setShowCustomInput(false);
              setCustomInput('');
            }}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-bold"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowCustomInput(true)}
          className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-orange-400 hover:text-orange-600 transition-all"
        >
          <Plus size={18} />
          <span className="font-semibold">Add Other Allergy or Restriction</span>
        </button>
      )}

      {totalSelected > 0 && (
        <div className="p-4 bg-orange-50 border-2 border-orange-200 rounded-xl">
          <p className="text-sm text-orange-900">
            <strong>Note:</strong> We'll ensure your server and kitchen staff are notified of your allergies and dietary restrictions.
          </p>
        </div>
      )}
    </div>
  );
}


