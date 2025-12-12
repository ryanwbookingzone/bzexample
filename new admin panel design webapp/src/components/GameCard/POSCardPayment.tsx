/**
 * POS GameCard Payment Integration
 * 
 * This component can be integrated into the existing POS system
 * to accept gamecard payments for purchases.
 */

import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Scan, 
  Check, 
  X, 
  AlertCircle,
  Loader,
  Zap
} from 'lucide-react';
import { rfidReaderService, type GameCard } from '../../services/rfidReaderService';

interface POSCardPaymentProps {
  totalAmount: number;
  orderId?: string;
  bookingId?: string;
  onSuccess: (transaction: any) => void;
  onCancel: () => void;
  onError: (error: string) => void;
}

export const POSCardPayment: React.FC<POSCardPaymentProps> = ({
  totalAmount,
  orderId,
  bookingId,
  onSuccess,
  onCancel,
  onError
}) => {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'validating' | 'processing' | 'success' | 'error'>('idle');
  const [card, setCard] = useState<GameCard | null>(null);
  const [message, setMessage] = useState<string>('');
  const [scanTimeout, setScanTimeout] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Auto-start scanning when component mounts
    startScanning();

    // Setup card listener
    rfidReaderService.onCardRead(handleCardRead);

    return () => {
      // Cleanup timeout on unmount
      if (scanTimeout) {
        clearTimeout(scanTimeout);
      }
    };
  }, []);

  const startScanning = () => {
    setStatus('scanning');
    setMessage('Please tap your GameCard on the reader...');

    // Set timeout for scanning
    const timeout = setTimeout(() => {
      if (status === 'scanning') {
        setStatus('error');
        setMessage('Scan timeout. Please try again.');
        onError('Scan timeout');
      }
    }, 30000); // 30 seconds

    setScanTimeout(timeout);
  };

  const handleCardRead = async (event: any) => {
    if (status !== 'scanning' || !event.read_success) return;

    // Clear timeout
    if (scanTimeout) {
      clearTimeout(scanTimeout);
      setScanTimeout(null);
    }

    setStatus('validating');
    setMessage('Validating card...');

    try {
      // Load card details
      const cardData = await rfidReaderService.getCardByUID(event.card_uid);

      if (!cardData) {
        throw new Error('Card not found. Please register this card first.');
      }

      if (cardData.status !== 'active') {
        throw new Error(`Card is ${cardData.status}. Cannot process payment.`);
      }

      if (cardData.is_locked) {
        throw new Error('Card is locked. Please contact support.');
      }

      // Check if card has expired
      if (cardData.expires_at && new Date(cardData.expires_at) < new Date()) {
        throw new Error('Card has expired.');
      }

      // Check balance
      const availableBalance = cardData.current_balance + cardData.bonus_balance;
      
      if (availableBalance < totalAmount) {
        throw new Error(`Insufficient balance. Card has $${availableBalance.toFixed(2)}, need $${totalAmount.toFixed(2)}`);
      }

      setCard(cardData);
      setStatus('processing');
      setMessage('Processing payment...');

      // Process the charge
      await processPayment(cardData);

    } catch (error: any) {
      console.error('Card validation/processing failed:', error);
      setStatus('error');
      setMessage(error.message || 'Payment failed');
      onError(error.message);

      // Play error beep
      playBeep('error');

      // Reset after 3 seconds
      setTimeout(() => {
        resetPayment();
      }, 3000);
    }
  };

  const processPayment = async (cardData: GameCard) => {
    try {
      const description = orderId 
        ? `POS Purchase - Order #${orderId}`
        : bookingId
        ? `Activity Booking - #${bookingId}`
        : `POS Purchase - $${totalAmount.toFixed(2)}`;

      const transaction = await rfidReaderService.chargeCard(
        cardData.card_uid,
        totalAmount,
        description,
        undefined, // reader_id (optional)
        bookingId,
        orderId
      );

      setStatus('success');
      setMessage('Payment successful!');
      
      // Play success beep
      playBeep('success');

      // Update card balance display
      setCard({
        ...cardData,
        current_balance: transaction.balance_after
      });

      // Notify parent component
      onSuccess(transaction);

      // Auto-close after 2 seconds
      setTimeout(() => {
        // Component will unmount
      }, 2000);

    } catch (error: any) {
      throw error; // Re-throw to be caught by handleCardRead
    }
  };

  const resetPayment = () => {
    setStatus('idle');
    setCard(null);
    setMessage('');
    startScanning();
  };

  const playBeep = (type: 'success' | 'error') => {
    const audio = new Audio(
      type === 'success' 
        ? 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuEz/LTgi4HHm7A7+OZSBAMZ7v0632SDg=='
        : 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQoGAACAgoSGiImKi4yNjo+QkJGRkpKSk5OTk5OTkpKSkZGQj46NjIuKiYeFg4GAfn18e3l4dnV0cnFvbmxramhnZWRiYWBfXVxbWllYV1ZVVFNSUVBPTk1MS0pJSEdGRUQ='
    );
    audio.play().catch(() => {});
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
      <div className="bg-slate-800 rounded-2xl border-2 border-slate-700 max-w-md w-full p-8 shadow-2xl">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-2">
            <CreditCard className="w-8 h-8 text-purple-400" />
            <h2 className="text-2xl font-bold text-white">GameCard Payment</h2>
          </div>
          <p className="text-gray-400">Total: {formatCurrency(totalAmount)}</p>
        </div>

        {/* Status Display */}
        <div className="mb-6">
          {status === 'scanning' && (
            <div className="text-center py-12">
              <div className="relative">
                <Scan className="w-20 h-20 mx-auto mb-4 text-purple-400 animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                </div>
              </div>
              <div className="text-xl text-white font-semibold mb-2">Waiting for card...</div>
              <div className="text-gray-400">{message}</div>
            </div>
          )}

          {status === 'validating' && (
            <div className="text-center py-12">
              <Loader className="w-16 h-16 mx-auto mb-4 text-blue-400 animate-spin" />
              <div className="text-xl text-white font-semibold mb-2">Validating...</div>
              <div className="text-gray-400">{message}</div>
            </div>
          )}

          {status === 'processing' && card && (
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/50 rounded-xl p-6">
              <div className="text-center mb-6">
                <Zap className="w-16 h-16 mx-auto mb-4 text-purple-400 animate-pulse" />
                <div className="text-xl text-white font-semibold mb-2">Processing Payment</div>
                <div className="text-gray-400">{message}</div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Card:</span>
                  <span className="text-white font-mono">
                    {card.card_number || card.card_uid.substring(0, 12) + '...'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Available Balance:</span>
                  <span className="text-white font-bold">
                    {formatCurrency(card.current_balance + card.bonus_balance)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Charge Amount:</span>
                  <span className="text-red-400 font-bold">
                    -{formatCurrency(totalAmount)}
                  </span>
                </div>
                <div className="border-t border-slate-600 pt-3 flex justify-between items-center">
                  <span className="text-gray-400">New Balance:</span>
                  <span className="text-green-400 font-bold text-xl">
                    {formatCurrency((card.current_balance + card.bonus_balance) - totalAmount)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {status === 'success' && card && (
            <div className="text-center py-12">
              <div className="bg-green-500/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Check className="w-16 h-16 text-green-400" />
              </div>
              <div className="text-2xl text-green-400 font-bold mb-2">Payment Successful!</div>
              <div className="text-gray-400 mb-6">{message}</div>
              
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-1">New Balance</div>
                <div className="text-3xl font-bold text-white">
                  {formatCurrency(card.current_balance + card.bonus_balance)}
                </div>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="text-center py-12">
              <div className="bg-red-500/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-16 h-16 text-red-400" />
              </div>
              <div className="text-2xl text-red-400 font-bold mb-2">Payment Failed</div>
              <div className="text-gray-400 mb-6">{message}</div>
              
              <button
                onClick={resetPayment}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {(status === 'scanning' || status === 'error') && (
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              disabled={status === 'processing'}
              className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
            
            {status === 'error' && (
              <button
                onClick={resetPayment}
                className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <Scan className="w-5 h-5" />
                Scan Again
              </button>
            )}
          </div>
        )}

        {/* Help Text */}
        {status === 'scanning' && (
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Make sure the card is within 5cm of the reader</p>
            <p className="mt-1">Timeout in 30 seconds</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default POSCardPayment;

