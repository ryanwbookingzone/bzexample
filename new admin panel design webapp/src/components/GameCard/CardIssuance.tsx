/**
 * Card Issuance & Registration Component
 * Allows staff to register new RFID cards with tap-to-register
 */

import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  User, 
  Scan, 
  Check, 
  X, 
  AlertCircle,
  UserPlus,
  Sparkles
} from 'lucide-react';
import { rfidReaderService, type GameCard } from '../../services/rfidReaderService';
import { supabase } from '../../lib/supabase';

interface CardType {
  id: string;
  type_name: string;
  type_code: string;
  description: string;
  color_hex: string;
  discount_percentage: number;
  bonus_percentage: number;
  min_topup_amount: number;
}

interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
}

export const CardIssuance: React.FC = () => {
  const [cardTypes, setCardTypes] = useState<CardType[]>([]);
  const [selectedType, setSelectedType] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedUID, setScannedUID] = useState<string>('');
  const [manualUID, setManualUID] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  
  // Customer binding
  const [bindToCustomer, setBindToCustomer] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  // Initial topup
  const [initialTopup, setInitialTopup] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<string>('cash');
  
  // Status
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  const [registeredCard, setRegisteredCard] = useState<GameCard | null>(null);

  useEffect(() => {
    loadCardTypes();
    setupCardScanListener();

    return () => {
      // Cleanup
    };
  }, []);

  const loadCardTypes = async () => {
    const { data, error } = await supabase
      .from('gamecard_types')
      .select('*')
      .eq('is_active', true)
      .order('type_name');

    if (data) {
      setCardTypes(data);
      if (data.length > 0) {
        setSelectedType(data[0].id);
      }
    }
  };

  const setupCardScanListener = () => {
    rfidReaderService.onCardDetected((event) => {
      if (isScanning) {
        console.log('Card detected:', event.card_uid);
        setScannedUID(event.card_uid);
        setIsScanning(false);
        setStatus('idle');
        setMessage('');
      }
    });
  };

  const startScanning = () => {
    setIsScanning(true);
    setStatus('scanning');
    setMessage('Tap your card on the reader...');
    setScannedUID('');
    
    // Auto-timeout after 30 seconds
    setTimeout(() => {
      if (isScanning) {
        setIsScanning(false);
        setStatus('error');
        setMessage('Scan timeout. Please try again.');
      }
    }, 30000);
  };

  const searchCustomers = async (query: string) => {
    if (!query || query.length < 2) {
      setCustomers([]);
      return;
    }

    const { data, error } = await supabase
      .from('customers')
      .select('id, first_name, last_name, email, phone')
      .or(`first_name.ilike.%${query}%,last_name.ilike.%${query}%,email.ilike.%${query}%,phone.ilike.%${query}%`)
      .limit(10);

    if (data) {
      setCustomers(data);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      searchCustomers(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleRegister = async () => {
    try {
      const uid = scannedUID || manualUID;
      
      if (!uid) {
        setStatus('error');
        setMessage('Please scan a card or enter a UID manually');
        return;
      }

      if (!selectedType) {
        setStatus('error');
        setMessage('Please select a card type');
        return;
      }

      setStatus('scanning');
      setMessage('Registering card...');

      // Check if card already exists
      const existingCard = await rfidReaderService.getCardByUID(uid);
      if (existingCard) {
        setStatus('error');
        setMessage('This card is already registered!');
        return;
      }

      // Register the card
      const newCard = await rfidReaderService.registerCard(
        uid,
        selectedType,
        selectedCustomer?.id
      );

      // Update card number if provided
      if (cardNumber) {
        await supabase
          .from('gamecards')
          .update({ card_number: cardNumber })
          .eq('id', newCard.id);
      }

      // Process initial topup if amount > 0
      if (initialTopup > 0) {
        await rfidReaderService.topUpCard(
          uid,
          initialTopup,
          paymentMethod
        );
      }

      setStatus('success');
      setMessage(`Card registered successfully! ${initialTopup > 0 ? `Added $${initialTopup.toFixed(2)} balance.` : ''}`);
      setRegisteredCard(newCard);

      // Play success sound
      playSuccessSound();

      // Reset form after 3 seconds
      setTimeout(() => {
        resetForm();
      }, 3000);

    } catch (error: any) {
      setStatus('error');
      setMessage(error.message || 'Failed to register card');
      console.error('Registration error:', error);
    }
  };

  const resetForm = () => {
    setScannedUID('');
    setManualUID('');
    setCardNumber('');
    setSelectedCustomer(null);
    setSearchQuery('');
    setInitialTopup(0);
    setStatus('idle');
    setMessage('');
    setRegisteredCard(null);
  };

  const playSuccessSound = () => {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuEz/LTgi4HHm7A7+OZSBAMZ7v0632SDg==');
    audio.play().catch(() => {});
  };

  const cardUID = scannedUID || manualUID;
  const selectedCardType = cardTypes.find(t => t.id === selectedType);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <CreditCard className="w-8 h-8 text-purple-400" />
          Issue New GameCard
        </h1>
        <p className="text-gray-400">Register a new RFID card and assign to customer</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Card Details */}
        <div className="space-y-6">
          {/* Card Scan Section */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Scan className="w-5 h-5 text-purple-400" />
              1. Scan Card
            </h3>

            {!cardUID ? (
              <div>
                <button
                  onClick={startScanning}
                  disabled={isScanning}
                  className={`w-full py-8 rounded-xl border-2 border-dashed transition-all ${
                    isScanning
                      ? 'border-purple-500 bg-purple-500/20 cursor-wait'
                      : 'border-slate-600 bg-slate-700/30 hover:border-purple-500 hover:bg-purple-500/10'
                  }`}
                >
                  <Scan className={`w-12 h-12 mx-auto mb-3 ${isScanning ? 'text-purple-400 animate-pulse' : 'text-gray-400'}`} />
                  <div className="text-white font-medium">
                    {isScanning ? 'Waiting for card...' : 'Tap to Scan'}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    {isScanning ? 'Place card on reader' : 'Click to start scanning'}
                  </div>
                </button>

                <div className="mt-4 text-center text-gray-500 text-sm">OR</div>

                <input
                  type="text"
                  placeholder="Enter UID manually (hex format)"
                  value={manualUID}
                  onChange={(e) => setManualUID(e.target.value)}
                  className="mt-4 w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
              </div>
            ) : (
              <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Card UID</div>
                    <div className="text-white font-mono font-bold">{cardUID}</div>
                  </div>
                  <Check className="w-8 h-8 text-green-400" />
                </div>
                <button
                  onClick={() => { setScannedUID(''); setManualUID(''); }}
                  className="mt-3 text-sm text-purple-400 hover:text-purple-300"
                >
                  Scan different card
                </button>
              </div>
            )}
          </div>

          {/* Card Type Selection */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              2. Select Card Type
            </h3>

            <div className="space-y-3">
              {cardTypes.map(type => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedType === type.id
                      ? 'border-purple-500 bg-purple-500/20'
                      : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-8 rounded"
                        style={{ backgroundColor: type.color_hex }}
                      />
                      <div>
                        <div className="text-white font-medium">{type.type_name}</div>
                        <div className="text-sm text-gray-400">{type.description}</div>
                      </div>
                    </div>
                    {selectedType === type.id && <Check className="w-5 h-5 text-purple-400" />}
                  </div>
                  <div className="mt-2 flex gap-3 text-xs text-gray-400">
                    {type.discount_percentage > 0 && <span>💰 {type.discount_percentage}% discount</span>}
                    {type.bonus_percentage > 0 && <span>🎁 {type.bonus_percentage}% bonus</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Optional Card Number */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4">Card Number (Optional)</h3>
            <input
              type="text"
              placeholder="e.g., GC-2025-0001"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            <p className="mt-2 text-sm text-gray-500">Human-readable card identifier</p>
          </div>
        </div>

        {/* Right Column - Customer Binding & Initial Topup */}
        <div className="space-y-6">
          {/* Customer Binding */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-purple-400" />
                3. Bind to Customer
              </h3>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bindToCustomer}
                  onChange={(e) => setBindToCustomer(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-600 bg-slate-700 checked:bg-purple-600"
                />
                <span className="text-sm text-gray-400">Optional</span>
              </label>
            </div>

            {bindToCustomer && (
              <div>
                <input
                  type="text"
                  placeholder="Search customer by name, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />

                {selectedCustomer ? (
                  <div className="mt-3 bg-green-500/10 border border-green-500/50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-medium">
                          {selectedCustomer.first_name} {selectedCustomer.last_name}
                        </div>
                        <div className="text-sm text-gray-400">{selectedCustomer.email}</div>
                        <div className="text-sm text-gray-400">{selectedCustomer.phone}</div>
                      </div>
                      <button
                        onClick={() => setSelectedCustomer(null)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ) : customers.length > 0 ? (
                  <div className="mt-3 max-h-64 overflow-y-auto space-y-2">
                    {customers.map(customer => (
                      <button
                        key={customer.id}
                        onClick={() => setSelectedCustomer(customer)}
                        className="w-full text-left p-3 bg-slate-700/30 hover:bg-slate-700/50 rounded-lg border border-slate-600 transition-colors"
                      >
                        <div className="text-white font-medium">
                          {customer.first_name} {customer.last_name}
                        </div>
                        <div className="text-sm text-gray-400">{customer.email}</div>
                      </button>
                    ))}
                  </div>
                ) : searchQuery.length >= 2 ? (
                  <div className="mt-3 p-4 text-center text-gray-500">
                    <UserPlus className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No customers found</p>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          {/* Initial Topup */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              💵 4. Initial Balance (Optional)
            </h3>

            <input
              type="number"
              min="0"
              step="0.01"
              value={initialTopup}
              onChange={(e) => setInitialTopup(parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 text-xl font-bold"
              placeholder="0.00"
            />

            {initialTopup > 0 && (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="online">Online Payment</option>
                    <option value="pos_integration">POS Integration</option>
                  </select>
                </div>

                {selectedCardType && selectedCardType.bonus_percentage > 0 && (
                  <div className="bg-purple-500/10 border border-purple-500/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-purple-400 text-sm">
                      <Sparkles className="w-4 h-4" />
                      <span>
                        +${(initialTopup * selectedCardType.bonus_percentage / 100).toFixed(2)} bonus ({selectedCardType.bonus_percentage}%)
                      </span>
                    </div>
                    <div className="text-white font-bold mt-1">
                      Total Credits: ${(initialTopup * (1 + selectedCardType.bonus_percentage / 100)).toFixed(2)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Status Message */}
          {message && (
            <div className={`rounded-xl p-4 border ${
              status === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' :
              status === 'error' ? 'bg-red-500/10 border-red-500/50 text-red-400' :
              status === 'scanning' ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' :
              'bg-gray-500/10 border-gray-500/50 text-gray-400'
            }`}>
              <div className="flex items-center gap-3">
                {status === 'success' && <Check className="w-5 h-5" />}
                {status === 'error' && <AlertCircle className="w-5 h-5" />}
                {status === 'scanning' && <Scan className="w-5 h-5 animate-pulse" />}
                <span>{message}</span>
              </div>
            </div>
          )}

          {/* Register Button */}
          <button
            onClick={handleRegister}
            disabled={!cardUID || !selectedType || status === 'scanning'}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-500/50 disabled:shadow-none"
          >
            {status === 'scanning' ? 'Processing...' : '✨ Register GameCard'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardIssuance;

