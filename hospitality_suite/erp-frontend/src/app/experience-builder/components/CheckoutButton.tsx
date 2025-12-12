'use client';

import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

export default function CheckoutButton() {
  const { cartItems, total, setActiveModal } = useExperienceBuilderStore();
  
  if (cartItems.length === 0) {
    return (
      <button
        disabled
        className="w-full py-4 bg-gray-300 text-gray-500 rounded-lg font-bold cursor-not-allowed"
      >
        Add items to checkout
      </button>
    );
  }
  
  return (
    <button
      onClick={() => setActiveModal('checkout')}
      className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
    >
      <ShoppingCart size={24} />
      <span>Checkout • ${total.toFixed(2)}</span>
    </button>
  );
}

