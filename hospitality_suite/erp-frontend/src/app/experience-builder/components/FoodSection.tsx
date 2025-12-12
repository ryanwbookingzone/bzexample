'use client';

import React from 'react';
import { Coffee, Plus } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

export default function FoodSection() {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  
  const foodItems = [
    { id: 'popcorn', name: 'Popcorn Combo', price: 12.99, icon: '🍿' },
    { id: 'nachos', name: 'Nachos Grande', price: 14.00, icon: '🌮' },
    { id: 'pizza', name: 'Large Pizza', price: 18.99, icon: '🍕' },
    { id: 'burger', name: 'Classic Burger', price: 14.99, icon: '🍔' },
    { id: 'wings', name: 'Buffalo Wings', price: 11.99, icon: '🍗' },
    { id: 'soda', name: 'Large Soda', price: 4.00, icon: '🥤' },
  ];
  
  const handleAddFood = (item: typeof foodItems[0], quantity: number = 1) => {
    addToCart({
      type: 'food',
      category: 'concessions',
      title: `${item.name} (${quantity}x)`,
      date: new Date(dateRange.startDate),
      duration: 0,
      quantity,
      unitPrice: item.price,
      totalPrice: item.price * quantity,
      details: {
        itemCode: item.id,
        icon: item.icon,
      },
    });
    
    toast.success(`Added ${quantity}x ${item.name}!`);
  };
  
  return (
    <div id="section-food" className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Coffee size={24} className="text-orange-600" />
          <h2 className="text-2xl font-bold">Food & Concessions</h2>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">Add food and drinks to your experience</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {foodItems.map(item => (
          <div key={item.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-orange-300 transition-colors">
            <div className="text-4xl mb-2">{item.icon}</div>
            <h3 className="font-bold mb-1">{item.name}</h3>
            <div className="text-lg font-bold text-orange-600 mb-3">${item.price}</div>
            <button
              onClick={() => handleAddFood(item, 2)}
              className="w-full py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              Add (2x)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

