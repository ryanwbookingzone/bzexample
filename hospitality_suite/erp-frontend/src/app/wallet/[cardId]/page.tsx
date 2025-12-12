'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { 
  CreditCard, 
  DollarSign, 
  Trophy, 
  Ticket, 
  Clock,
  TrendingUp,
  Settings,
  Plus,
  ArrowUpDown
} from 'lucide-react';

// Mock data - replace with API calls
const mockCardData = {
  cardNumber: 'GC-2025-12345',
  cardType: 'VIP Card',
  customer: 'John Smith',
  balances: {
    dollars: 47.50,
    credits: 250,
    tickets: 1840,
    loyaltyPoints: 1245,
    timeMinutes: 120,
  },
  autoReload: {
    enabled: true,
    threshold: 10.00,
    amount: 50.00,
    linkedCard: '****4242',
  },
  recentTransactions: [
    { id: 1, type: 'Deduct', balanceType: 'Dollars', amount: -12.50, description: 'Bowling - Lane 5', date: '2025-01-27 14:30' },
    { id: 2, type: 'Reward', balanceType: 'Loyalty Points', amount: 12, description: 'Points earned from bowling', date: '2025-01-27 14:30' },
    { id: 3, type: 'Deduct', balanceType: 'Credits', amount: -50, description: 'Arcade games', date: '2025-01-27 15:15' },
    { id: 4, type: 'Reward', balanceType: 'Tickets', amount: 245, description: 'Won from Skee-Ball', date: '2025-01-27 15:20' },
    { id: 5, type: 'Load', balanceType: 'Dollars', amount: 50.00, description: 'Auto-reload from ****4242', date: '2025-01-27 16:00' },
  ],
};

export default function WalletCardPage() {
  const params = useParams();
  const [showSettings, setShowSettings] = useState(false);
  const card = mockCardData;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Universal Wallet Card</h1>
        <p className="text-gray-600">Manage your balances, view history, and configure auto-reload</p>
      </div>

      {/* Card Overview */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white mb-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-indigo-200 text-sm mb-1">Card Number</p>
            <p className="text-2xl font-bold">{card.cardNumber}</p>
          </div>
          <CreditCard className="w-12 h-12 opacity-80" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-indigo-200 text-sm mb-1">Cardholder</p>
            <p className="text-xl font-semibold">{card.customer}</p>
          </div>
          <div className="bg-white/20 px-4 py-2 rounded-lg">
            <p className="text-sm font-medium">{card.cardType}</p>
          </div>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
        {/* Dollar Balance */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 text-green-600" />
            <button className="text-indigo-600 hover:text-indigo-700">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <p className="text-gray-600 text-sm mb-1">Dollar Balance</p>
          <p className="text-3xl font-bold text-gray-900">${card.balances.dollars.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-2">Use for any purchase</p>
        </div>

        {/* Credits */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <CreditCard className="w-8 h-8 text-blue-600" />
            <button className="text-indigo-600 hover:text-indigo-700">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <p className="text-gray-600 text-sm mb-1">Game Credits</p>
          <p className="text-3xl font-bold text-gray-900">{card.balances.credits}</p>
          <p className="text-xs text-gray-500 mt-2">Arcade games only</p>
        </div>

        {/* Tickets */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Ticket className="w-8 h-8 text-yellow-600" />
            <button className="text-indigo-600 hover:text-indigo-700">
              <ArrowUpDown className="w-5 h-5" />
            </button>
          </div>
          <p className="text-gray-600 text-sm mb-1">Prize Tickets</p>
          <p className="text-3xl font-bold text-gray-900">{card.balances.tickets.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-2">Redeem for prizes</p>
        </div>

        {/* Loyalty Points */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Trophy className="w-8 h-8 text-amber-600" />
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Loyalty Points</p>
          <p className="text-3xl font-bold text-gray-900">{card.balances.loyaltyPoints.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-2">1 pt per $1 spent</p>
        </div>

        {/* Time Balance */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-purple-600" />
            <button className="text-indigo-600 hover:text-indigo-700">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <p className="text-gray-600 text-sm mb-1">Time Balance</p>
          <p className="text-3xl font-bold text-gray-900">{card.balances.timeMinutes}</p>
          <p className="text-xs text-gray-500 mt-2">Minutes for activities</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transaction History */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Transactions</h2>
          <div className="space-y-4">
            {card.recentTransactions.map((txn) => (
              <div key={txn.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{txn.description}</p>
                  <p className="text-sm text-gray-600">{txn.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.amount > 0 ? '+' : ''}{txn.amount} {txn.balanceType}
                  </p>
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-700">
                    {txn.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-Reload Settings */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Auto-Reload</h2>
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="text-indigo-600 hover:text-indigo-700"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {card.autoReload.enabled ? (
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-medium text-green-800 mb-2">✓ Auto-Reload Enabled</p>
                <p className="text-xs text-green-700">
                  Reload ${card.autoReload.amount.toFixed(2)} when balance falls below ${card.autoReload.threshold.toFixed(2)}
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Linked Card:</span>
                  <span className="font-medium">{card.autoReload.linkedCard}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Threshold:</span>
                  <span className="font-medium">${card.autoReload.threshold.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Reload Amount:</span>
                  <span className="font-medium">${card.autoReload.amount.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium">
                Edit Settings
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">Auto-reload is currently disabled</p>
              <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
                Enable Auto-Reload
              </button>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">Benefits</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Never run out of balance
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Spend 30% more on average
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">✓</span>
                Seamless experience
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

