/**
 * Card Top-up Component
 * Quick top-up interface with package selection and real-time balance display
 */

import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  DollarSign, 
  Scan, 
  Check, 
  TrendingUp,
  AlertCircle,
  Zap,
  Gift,
  Clock,
  Receipt
} from 'lucide-react';
import { rfidReaderService, type GameCard, type TopupPackage } from '../../services/rfidReaderService';

export const CardTopup: React.FC = () => {
  const [packages, setPackages] = useState<TopupPackage[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('cash');
  
  // Card state
  const [card, setCard] = useState<GameCard | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'found' | 'error'>('idle');
  
  // Transaction state
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactionResult, setTransactionResult] = useState<{
    success: boolean;
    message: string;
    amount?: number;
    bonus?: number;
    newBalance?: number;
  } | null>(null);

  // Transaction history for current session
  const [sessionTransactions, setSessionTransactions] = useState<Array<{
    timestamp: string;
    card_uid: string;
    amount: number;
    bonus: number;
    method: string;
  }>>([]);

  useEffect(() => {
    loadPackages();
    setupCardListener();
  }, []);

  const loadPackages = async () => {
    const data = await rfidReaderService.getTopupPackages();
    setPackages(data);
    if (data.length > 0) {
      setSelectedPackage(data[1]?.id || data[0].id); // Default to 2nd package (usually best value)
    }
  };

  const setupCardListener = () => {
    rfidReaderService.onCardRead(async (event) => {
      if (isScanning && event.read_success) {
        console.log('Card scanned:', event.card_uid);
        await loadCard(event.card_uid);
      }
    });
  };

  const startScanning = () => {
    setIsScanning(true);
    setScanStatus('scanning');
    setCard(null);
    setTransactionResult(null);
  };

  const loadCard = async (cardUID: string) => {
    try {
      setScanStatus('scanning');
      const cardData = await rfidReaderService.getCardByUID(cardUID);
      
      if (!cardData) {
        setScanStatus('error');
        setTransactionResult({
          success: false,
          message: 'Card not found. Please register this card first.'
        });
        setIsScanning(false);
        return;
      }

      if (cardData.status !== 'active') {
        setScanStatus('error');
        setTransactionResult({
          success: false,
          message: `Card is ${cardData.status}. Cannot process top-up.`
        });
        setIsScanning(false);
        return;
      }

      setCard(cardData);
      setScanStatus('found');
      setIsScanning(false);
      
      // Play success beep
      playBeep('success');
      
    } catch (error: any) {
      console.error('Failed to load card:', error);
      setScanStatus('error');
      setTransactionResult({
        success: false,
        message: error.message || 'Failed to load card data'
      });
      setIsScanning(false);
    }
  };

  const processTopup = async () => {
    if (!card) {
      alert('No card scanned');
      return;
    }

    setIsProcessing(true);
    setTransactionResult(null);

    try {
      // Determine amount
      let amount = 0;
      let bonusAmount = 0;

      if (selectedPackage) {
        const pkg = packages.find(p => p.id === selectedPackage);
        if (pkg) {
          amount = pkg.topup_amount;
          bonusAmount = pkg.bonus_amount;
        }
      } else if (customAmount) {
        amount = parseFloat(customAmount);
        // Calculate bonus based on card type
        // (would need to fetch card type details for bonus calculation)
      }

      if (amount <= 0) {
        throw new Error('Invalid amount');
      }

      // Process the transaction
      const transaction = await rfidReaderService.topUpCard(
        card.card_uid,
        amount,
        paymentMethod,
        undefined, // reader_id
        bonusAmount
      );

      const newBalance = transaction.balance_after;

      setTransactionResult({
        success: true,
        message: 'Top-up successful!',
        amount,
        bonus: bonusAmount,
        newBalance
      });

      // Add to session history
      setSessionTransactions(prev => [{
        timestamp: new Date().toISOString(),
        card_uid: card.card_uid,
        amount,
        bonus: bonusAmount,
        method: paymentMethod
      }, ...prev.slice(0, 9)]); // Keep last 10

      // Update card balance locally
      setCard({
        ...card,
        current_balance: newBalance
      });

      // Play success sound
      playBeep('success');
      playConfetti();

      // Auto-clear after 3 seconds
      setTimeout(() => {
        resetTransaction();
      }, 3000);

    } catch (error: any) {
      console.error('Top-up failed:', error);
      setTransactionResult({
        success: false,
        message: error.message || 'Top-up failed'
      });
      playBeep('error');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetTransaction = () => {
    setCard(null);
    setScanStatus('idle');
    setTransactionResult(null);
    setSelectedPackage(packages[1]?.id || packages[0]?.id);
    setCustomAmount('');
  };

  const playBeep = (type: 'success' | 'error') => {
    const audio = new Audio(
      type === 'success' 
        ? 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuEz/LTgi4HHm7A7+OZSBAMZ7v0632SDg=='
        : 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQoGAACAgoSGiImKi4yNjo+QkJGRkpKSk5OTk5OTkpKSkZGQj46NjIuKiYeFg4GAfn18e3l4dnV0cnFvbmxramhnZWRiYWBfXVxbWllYV1ZVVFNSUVBPTk1MS0pJSEdGRUQ='
    );
    audio.play().catch(() => {});
  };

  const playConfetti = () => {
    // Simple confetti animation trigger
    console.log('🎉 Confetti!');
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const selectedPkg = packages.find(p => p.id === selectedPackage);
  const topupAmount = selectedPkg ? selectedPkg.topup_amount : (parseFloat(customAmount) || 0);
  const bonusAmount = selectedPkg ? selectedPkg.bonus_amount : 0;
  const totalCredits = topupAmount + bonusAmount;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-green-400" />
          Card Top-up Station
        </h1>
        <p className="text-gray-400">Quick balance reload for game cards</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Card Scan & Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Scan Card Section */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Scan className="w-6 h-6 text-purple-400" />
              Step 1: Scan Card
            </h2>

            {!card ? (
              <button
                onClick={startScanning}
                disabled={isScanning}
                className={`w-full py-12 rounded-xl border-2 border-dashed transition-all ${
                  isScanning
                    ? 'border-purple-500 bg-purple-500/20 cursor-wait'
                    : 'border-slate-600 bg-slate-700/30 hover:border-purple-500 hover:bg-purple-500/10'
                }`}
              >
                <Scan className={`w-16 h-16 mx-auto mb-4 ${isScanning ? 'text-purple-400 animate-pulse' : 'text-gray-400'}`} />
                <div className="text-2xl text-white font-bold mb-2">
                  {isScanning ? 'Waiting for card...' : 'Tap Card on Reader'}
                </div>
                <div className="text-gray-400">
                  {isScanning ? 'Place your game card on the RFID reader' : 'Click to activate reader'}
                </div>
              </button>
            ) : (
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/50 rounded-xl p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Card Number</div>
                      <div className="text-xl font-bold text-white">
                        {card.card_number || card.card_uid.substring(0, 16) + '...'}
                      </div>
                      <div className="text-xs text-gray-500 font-mono mt-1">UID: {card.card_uid}</div>
                    </div>
                  </div>
                  <button
                    onClick={resetTransaction}
                    className="text-sm text-purple-400 hover:text-purple-300 font-medium"
                  >
                    Scan Different Card
                  </button>
                </div>

                {/* Current Balance - Large Display */}
                <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
                  <div className="text-sm text-gray-400 mb-2">Current Balance</div>
                  <div className="text-5xl font-bold text-white mb-4">
                    {formatCurrency(card.current_balance + card.bonus_balance)}
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Regular: </span>
                      <span className="text-white font-medium">{formatCurrency(card.current_balance)}</span>
                    </div>
                    {card.bonus_balance > 0 && (
                      <div>
                        <span className="text-gray-400">Bonus: </span>
                        <span className="text-purple-400 font-medium">{formatCurrency(card.bonus_balance)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Status */}
                <div className="mt-4 flex items-center gap-3">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    card.status === 'active' ? 'bg-green-500/20 text-green-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {card.status.toUpperCase()}
                  </div>
                  {card.last_used_at && (
                    <div className="text-sm text-gray-400 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Last used: {new Date(card.last_used_at).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Package Selection */}
          {card && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Gift className="w-6 h-6 text-purple-400" />
                Step 2: Select Amount
              </h2>

              {/* Predefined Packages */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                {packages.map(pkg => (
                  <button
                    key={pkg.id}
                    onClick={() => { setSelectedPackage(pkg.id); setCustomAmount(''); }}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedPackage === pkg.id
                        ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/50'
                        : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                    }`}
                  >
                    {pkg.is_promotional && (
                      <div className="text-xs bg-red-500 text-white px-2 py-1 rounded-full w-fit mb-2">
                        PROMO
                      </div>
                    )}
                    <div className="text-2xl font-bold text-white mb-1">
                      {formatCurrency(pkg.topup_amount)}
                    </div>
                    {pkg.bonus_amount > 0 && (
                      <div className="text-sm text-green-400 flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        +{formatCurrency(pkg.bonus_amount)} bonus
                      </div>
                    )}
                    <div className="text-xs text-gray-500 mt-1">
                      = {formatCurrency(pkg.total_credits)} total
                    </div>
                  </button>
                ))}
              </div>

              {/* Custom Amount */}
              <div className="mt-4">
                <label className="text-sm text-gray-400 mb-2 block">Or Enter Custom Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={customAmount}
                    onChange={(e) => { setCustomAmount(e.target.value); setSelectedPackage(null); }}
                    placeholder="0.00"
                    className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-2xl font-bold placeholder-gray-600 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-6">
                <label className="text-sm text-gray-400 mb-2 block">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'cash', label: '💵 Cash' },
                    { value: 'card', label: '💳 Card' },
                    { value: 'online', label: '🌐 Online' },
                    { value: 'pos_integration', label: '🖥️ POS' }
                  ].map(method => (
                    <button
                      key={method.value}
                      onClick={() => setPaymentMethod(method.value)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        paymentMethod === method.value
                          ? 'border-purple-500 bg-purple-500/20'
                          : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-white font-medium">{method.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Process Button */}
          {card && (
            <div>
              {/* Summary */}
              {topupAmount > 0 && (
                <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/50 rounded-xl p-6 mb-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">You Pay</div>
                      <div className="text-2xl font-bold text-white">{formatCurrency(topupAmount)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Bonus</div>
                      <div className="text-2xl font-bold text-green-400">+{formatCurrency(bonusAmount)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Total Credits</div>
                      <div className="text-2xl font-bold text-purple-400">{formatCurrency(totalCredits)}</div>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={processTopup}
                disabled={topupAmount <= 0 || isProcessing}
                className="w-full py-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white text-2xl font-bold rounded-xl transition-all shadow-lg shadow-green-500/50 disabled:shadow-none"
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <Zap className="w-6 h-6" />
                    Complete Top-up {topupAmount > 0 && `• ${formatCurrency(topupAmount)}`}
                  </div>
                )}
              </button>
            </div>
          )}

          {/* Transaction Result */}
          {transactionResult && (
            <div className={`rounded-xl p-6 border-2 ${
              transactionResult.success
                ? 'bg-green-500/10 border-green-500'
                : 'bg-red-500/10 border-red-500'
            }`}>
              <div className="flex items-center gap-4">
                {transactionResult.success ? (
                  <Check className="w-12 h-12 text-green-400" />
                ) : (
                  <AlertCircle className="w-12 h-12 text-red-400" />
                )}
                <div className="flex-1">
                  <div className={`text-2xl font-bold mb-2 ${
                    transactionResult.success ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {transactionResult.message}
                  </div>
                  {transactionResult.success && transactionResult.newBalance !== undefined && (
                    <div className="text-white">
                      New Balance: <span className="font-bold text-3xl">{formatCurrency(transactionResult.newBalance)}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Session History */}
        <div className="space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Receipt className="w-5 h-5 text-purple-400" />
              Session History
            </h2>

            {sessionTransactions.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Receipt className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No transactions yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sessionTransactions.map((tx, idx) => (
                  <div key={idx} className="bg-slate-700/30 rounded-lg p-3 border border-slate-600">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-white font-bold">{formatCurrency(tx.amount)}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(tx.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                    {tx.bonus > 0 && (
                      <div className="text-sm text-green-400 mb-1">+{formatCurrency(tx.bonus)} bonus</div>
                    )}
                    <div className="text-xs text-gray-400 font-mono">{tx.card_uid.substring(0, 16)}...</div>
                    <div className="text-xs text-gray-500 mt-1">{tx.method}</div>
                  </div>
                ))}
              </div>
            )}

            {sessionTransactions.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-600">
                <div className="flex justify-between text-white font-bold">
                  <span>Session Total:</span>
                  <span>{formatCurrency(sessionTransactions.reduce((sum, tx) => sum + tx.amount, 0))}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {sessionTransactions.length} transaction(s)
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardTopup;

