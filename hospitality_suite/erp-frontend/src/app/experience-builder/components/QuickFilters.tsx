'use client';

import React from 'react';
import { Hotel, Film, Utensils, GamepadIcon } from 'lucide-react';

export default function QuickFilters() {
  const categories = [
    { id: 'hotel', icon: Hotel, label: 'Hotel', color: 'bg-blue-500' },
    { id: 'movies', icon: Film, label: 'Movies', color: 'bg-purple-500' },
    { id: 'dining', icon: Utensils, label: 'Dining', color: 'bg-orange-500' },
    { id: 'activities', icon: GamepadIcon, label: 'Activities', color: 'bg-green-500' },
  ];
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(`section-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  return (
    <div className="flex gap-3 flex-wrap">
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => scrollToSection(cat.id)}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-white ${cat.color} hover:opacity-90 transition-opacity shadow-md hover:shadow-lg`}
        >
          <cat.icon size={20} />
          <span className="font-medium">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}

