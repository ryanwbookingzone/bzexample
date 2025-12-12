'use client';

import React from 'react';
import { GamepadIcon, Zap } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

export default function GameCardSection() {
  const { addToCart, dateRange } = useExperienceBuilderStore();
  
  const gameCards = [
    { id: 'starter', name: 'Starter Card', amount: 20, bonus: 0, description: 'Perfect for quick fun' },
    { id: 'power', name: 'Power Card', amount: 50, bonus: 10, description: 'Most popular choice' },
    { id: 'ultimate', name: 'Ultimate Card', amount: 100, bonus: 25, description: 'Best value!' },
  ];
  
  const handleAddCard = (card: typeof gameCards[0]) => {
    addToCart({
      type: 'gamecard',
      category: 'arcade',
      title: `${card.name} ($${card.amount}${card.bonus > 0 ? ` + $${card.bonus} bonus` : ''})`,
      date: new Date(dateRange.startDate),
      duration: 0,
      quantity: 1,
      unitPrice: card.amount,
      totalPrice: card.amount,
      details: {
        cardType: card.id,
        amount: card.amount,
        bonus: card.bonus,
        totalValue: card.amount + card.bonus,
      },
    });
    
    toast.success(`Added ${card.name} with ${card.bonus > 0 ? `$${card.bonus} bonus!` : 'no bonus'}`);
  };
  
  return (
    <div id="section-gamecard" className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <GamepadIcon size={24} className="text-green-600" />
          <h2 className="text-2xl font-bold">Game Cards</h2>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">Load credits for arcade games and attractions</p>
      
      <div className="grid grid-cols-3 gap-4">
        {gameCards.map(card => (
          <div key={card.id} className={`border-2 ${card.bonus > 0 ? 'border-green-400' : 'border-gray-200'} rounded-lg p-4 hover:shadow-lg transition-all relative`}>
            {card.bonus > 0 && (
              <div className="absolute -top-3 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Zap size={12} />
                +${card.bonus} Bonus!
              </div>
            )}
            <h3 className="font-bold text-lg mb-1">{card.name}</h3>
            <p className="text-sm text-gray-600 mb-3">{card.description}</p>
            <div className="text-3xl font-bold text-green-600 mb-2">${card.amount}</div>
            {card.bonus > 0 && (
              <div className="text-sm text-green-600 font-medium mb-3">
                Total value: ${card.amount + card.bonus}
              </div>
            )}
            <button
              onClick={() => handleAddCard(card)}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

