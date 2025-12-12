'use client';

import { useState } from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import type { BookingData } from './BookingWizard';

const MOCK_ADDONS = [
  { id: 'skates', name: 'Skate Rentals', category: 'Equipment', price: 5.00, inventory: 50 },
  { id: 'pizza', name: 'Large Pizza', category: 'Food', price: 18.00, inventory: 20 },
  { id: 'soda', name: 'Unlimited Soda', category: 'Beverage', price: 4.00, inventory: 100 },
  { id: 'cake', name: 'Birthday Cake', category: 'Food', price: 30.00, inventory: 5 },
  { id: 'balloons', name: 'Balloon Decorations', category: 'Extras', price: 25.00, inventory: 10 },
  { id: 'wings', name: 'Buffalo Wings (24 count)', category: 'Food', price: 22.00, inventory: 15 },
  { id: 'nachos', name: 'Loaded Nachos', category: 'Food', price: 12.00, inventory: 25 },
  { id: 'tokens', name: '$10 Arcade Tokens', category: 'Entertainment', price: 10.00, inventory: 999 },
];

export function Step4Addons({
  data,
  onUpdate,
}: {
  data: BookingData;
  onUpdate: (updates: Partial<BookingData>) => void;
}) {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    data.addons.reduce((acc, addon) => {
      acc[addon.id] = addon.quantity;
      return acc;
    }, {} as Record<string, number>)
  );

  const updateQuantity = (addonId: string, newQuantity: number) => {
    const clampedQuantity = Math.max(0, Math.min(newQuantity, 99));
    
    setQuantities((prev) => ({
      ...prev,
      [addonId]: clampedQuantity,
    }));

    const addon = MOCK_ADDONS.find(a => a.id === addonId);
    if (!addon) return;

    if (clampedQuantity === 0) {
      // Remove addon
      onUpdate({
        addons: data.addons.filter(a => a.id !== addonId),
      });
    } else {
      // Update or add addon
      const existingAddon = data.addons.find(a => a.id === addonId);
      if (existingAddon) {
        onUpdate({
          addons: data.addons.map(a =>
            a.id === addonId ? { ...a, quantity: clampedQuantity } : a
          ),
        });
      } else {
        onUpdate({
          addons: [
            ...data.addons,
            {
              id: addon.id,
              name: addon.name,
              price: addon.price,
              quantity: clampedQuantity,
              category: addon.category,
            },
          ],
        });
      }
    }
  };

  const calculateSubtotal = () => {
    return data.addons.reduce((sum, addon) => sum + (addon.price * addon.quantity), 0);
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      Equipment: '🎿',
      Food: '🍕',
      Beverage: '🥤',
      Extras: '🎈',
      Entertainment: '🎮',
    };
    return icons[category] || '🛒';
  };

  // Group addons by category
  const groupedAddons = MOCK_ADDONS.reduce((acc, addon) => {
    if (!acc[addon.category]) acc[addon.category] = [];
    acc[addon.category].push(addon);
    return acc;
  }, {} as Record<string, typeof MOCK_ADDONS>);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Add-ons & Extras</h2>
        <p className="text-gray-600">Enhance your experience (optional)</p>
      </div>

      {/* Add-ons by Category */}
      {Object.entries(groupedAddons).map(([category, addons]) => (
        <div key={category} className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <span>{getCategoryIcon(category)}</span>
            {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {addons.map((addon) => {
              const quantity = quantities[addon.id] || 0;
              const isSelected = quantity > 0;
              const isLowStock = addon.inventory < 5;

              return (
                <div
                  key={addon.id}
                  className={`bg-white border-2 rounded-lg p-4 transition-all ${
                    isSelected
                      ? 'border-purple-600 shadow-md'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{addon.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-lg font-bold text-purple-600">
                          ${addon.price.toFixed(2)}
                        </span>
                        {isLowStock && (
                          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">
                            Only {addon.inventory} left
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(addon.id, quantity - 1)}
                      disabled={quantity === 0}
                      className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => updateQuantity(addon.id, parseInt(e.target.value) || 0)}
                      className="w-16 px-2 py-1 text-center border border-gray-300 rounded-lg"
                      min="0"
                      max="99"
                    />
                    <button
                      onClick={() => updateQuantity(addon.id, quantity + 1)}
                      disabled={quantity >= addon.inventory}
                      className="w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-700 text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    {quantity > 0 && (
                      <span className="text-sm font-medium text-gray-600">
                        = ${(addon.price * quantity).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Skip or Continue */}
      {data.addons.length === 0 && (
        <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
          <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">No add-ons selected. You can add them anytime!</p>
        </div>
      )}

      {/* Summary */}
      {data.addons.length > 0 && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h3 className="font-semibold text-purple-900 mb-3">Add-ons Summary</h3>
          <div className="space-y-2">
            {data.addons.map((addon) => (
              <div key={addon.id} className="flex justify-between text-sm text-purple-800">
                <span>
                  {addon.name} × {addon.quantity}
                </span>
                <span className="font-medium">${(addon.price * addon.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-purple-300 pt-2 mt-2 flex justify-between font-semibold text-purple-900">
              <span>Add-ons Subtotal:</span>
              <span>${calculateSubtotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

