'use client';

import React, { useState } from 'react';
import { X, CreditCard, DollarSign, Home, Split, Plus, Trash2, Check, AlertCircle, FileText, Shield } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const router = useRouter();
  const { 
    cartItems, 
    total, 
    subtotal,
    discounts,
    tax,
    guestInfo, 
    dateRange, 
    clearCart,
    paymentProcessing,
    legalDocuments,
    setActiveModal,
    addPaymentMethod: storeAddPaymentMethod,
    processSplitPayment,
    addDeposit,
  } = useExperienceBuilderStore();
  
  const [step, setStep] = useState<'review' | 'payment' | 'confirm'>('review');
  const [paymentOption, setPaymentOption] = useState<'full' | 'deposit'>('full');
  const [email, setEmail] = useState(guestInfo.email);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Split payment state
  const [splitPayments, setSplitPayments] = useState<Array<{
    id: string;
    method: 'card' | 'cash' | 'room_charge' | 'gift_card' | 'points';
    amount: number;
    status: 'pending' | 'completed' | 'failed';
  }>>([]);
  
  // Card details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [cardName, setCardName] = useState('');
  
  // Room charge
  const [roomNumber, setRoomNumber] = useState('');
  
  // Gift card
  const [giftCardNumber, setGiftCardNumber] = useState('');
  const [giftCardBalance, setGiftCardBalance] = useState(0);
  
  const depositAmount = Math.max(150, total * 0.3); // 30% deposit, minimum $150
  const amountToPay = paymentOption === 'deposit' ? depositAmount : total;
  const paidSoFar = splitPayments.reduce((sum, p) => sum + p.amount, 0);
  const remainingAmount = amountToPay - paidSoFar;
  
  // Check if waivers are signed
  const allWaiversSigned = legalDocuments.waivers.every(w => w.required ? w.acceptedBy : true);
  
  const handleAddSplitPayment = () => {
    if (splitPayments.length >= 4) {
      toast.error('Maximum 4 payment methods allowed');
      return;
    }
    
    setSplitPayments([
      ...splitPayments,
      {
        id: `split-${Date.now()}`,
        method: 'card',
        amount: remainingAmount,
        status: 'pending',
      },
    ]);
  };
  
  const handleRemoveSplitPayment = (id: string) => {
    setSplitPayments(splitPayments.filter(p => p.id !== id));
  };
  
  const handleUpdateSplitAmount = (id: string, amount: number) => {
    setSplitPayments(splitPayments.map(p => 
      p.id === id ? { ...p, amount: Math.max(0, Math.min(amount, remainingAmount + p.amount)) } : p
    ));
  };
  
  const handleProcessPayment = async () => {
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    
    if (!allWaiversSigned) {
      toast.error('Please sign all required waivers');
      setActiveModal('waiver_sign');
      return;
    }
    
    if (remainingAmount > 0.01) {
      toast.error(`Please allocate remaining $${remainingAmount.toFixed(2)}`);
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Process each payment method
      for (const payment of splitPayments) {
        // Validate payment method
        if (payment.method === 'card' && (!cardNumber || !cardExpiry || !cardCVV || !cardName)) {
          throw new Error('Please complete card details');
        }
        
        if (payment.method === 'room_charge' && !roomNumber) {
          throw new Error('Please enter room number');
        }
        
        if (payment.method === 'gift_card' && !giftCardNumber) {
          throw new Error('Please enter gift card number');
        }
        
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Add to store
        storeAddPaymentMethod({
          id: payment.id,
          method: payment.method,
          amount: payment.amount,
          status: 'pending',
          transactionId: `TXN-${Date.now()}`,
          timestamp: new Date(),
          details: {
            cardLast4: payment.method === 'card' ? cardNumber.slice(-4) : undefined,
            roomNumber: payment.method === 'room_charge' ? roomNumber : undefined,
            giftCardNumber: payment.method === 'gift_card' ? giftCardNumber : undefined,
          },
        });
        
        // Process split payment
        processSplitPayment(payment.id, payment.amount, payment.method);
      }
      
      // Handle deposit if selected
      if (paymentOption === 'deposit') {
        addDeposit(depositAmount, new Date());
      }
      
      // Generate booking confirmation
      const bookingId = `BKG-${Date.now()}`;
      const bookingData = {
        bookingId,
        guestInfo: { ...guestInfo, email },
        dateRange,
        cartItems,
        subtotal,
        discounts,
        tax,
        total,
        paymentOption,
        amountPaid: amountToPay,
        balance: total - amountToPay,
        payments: splitPayments,
        createdAt: new Date(),
      };
      
      console.log('Booking submitted:', bookingData);
      
      // Show success
      toast.success('🎉 Booking confirmed!');
      setStep('confirm');
      
    } catch (error: any) {
      toast.error(error.message || 'Payment processing failed');
      setIsProcessing(false);
    }
  };
  
  const handleComplete = () => {
    clearCart();
    onClose();
    
    // Redirect to booking confirmation page
    setTimeout(() => {
      router.push('/bookings');
    }, 1000);
  };
  
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-2xl font-bold">Secure Checkout</h2>
            <p className="text-gray-600">
              {step === 'review' && 'Review your booking'}
              {step === 'payment' && 'Enter payment details'}
              {step === 'confirm' && 'Booking confirmed!'}
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center justify-between">
            {['Review', 'Payment', 'Confirm'].map((label, idx) => (
              <div key={label} className="flex items-center flex-1">
                <div className={`flex items-center gap-2 flex-1 ${
                  idx > 0 ? 'ml-2' : ''
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    (step === 'review' && idx === 0) || (step === 'payment' && idx === 1) || (step === 'confirm' && idx === 2)
                      ? 'bg-purple-600 text-white'
                      : idx < ['review', 'payment', 'confirm'].indexOf(step)
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {idx < ['review', 'payment', 'confirm'].indexOf(step) ? <Check className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className="text-sm font-medium">{label}</span>
                </div>
                {idx < 2 && (
                  <div className={`h-0.5 flex-1 mx-2 ${
                    idx < ['review', 'payment', 'confirm'].indexOf(step)
                      ? 'bg-green-600'
                      : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {step === 'review' && (
            <>
              {/* Waiver Check */}
              {!allWaiversSigned && (
                <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <div className="font-bold text-red-900 mb-1">Action Required: Sign Waivers</div>
                      <p className="text-sm text-red-800 mb-3">
                        All guests must sign liability waivers before proceeding with checkout.
                      </p>
                      <button
                        onClick={() => {
                          onClose();
                          setActiveModal('waiver_sign');
                        }}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4" />
                        Sign Waivers Now
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Order Summary */}
              <div>
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  Order Summary
                </h3>
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 space-y-2 max-h-96 overflow-y-auto border-2 border-purple-200">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm bg-white rounded-lg p-3">
                      <div className="flex-1">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-gray-500">
                          {item.date.toLocaleDateString()}
                          {item.time && ` • ${item.time}`}
                          {item.quantity > 1 && ` • Qty: ${item.quantity}`}
                        </div>
                      </div>
                      <span className="font-bold">${item.totalPrice.toFixed(2)}</span>
                    </div>
                  ))}
                  
                  <div className="border-t-2 border-purple-300 pt-3 mt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    {discounts > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Discounts</span>
                        <span className="font-bold">-${discounts.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span>Tax</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-purple-300">
                      <span className="font-bold text-lg">Total</span>
                      <span className="font-bold text-2xl text-purple-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Contact Info */}
              <div>
                <h3 className="font-bold text-lg mb-3">Contact Information</h3>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
                  required
                />
                <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  We'll send your confirmation, tickets, and waivers to this email
                </p>
              </div>
              
              {/* Payment Option */}
              <div>
                <h3 className="font-bold text-lg mb-3">Payment Option</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentOption('full')}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      paymentOption === 'full'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-bold text-lg mb-1">Pay Full Amount</div>
                    <div className="text-2xl font-bold text-purple-600 mb-2">
                      ${total.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-600">
                      Pay in full today and you're all set!
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setPaymentOption('deposit')}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      paymentOption === 'deposit'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-bold text-lg mb-1">Pay Deposit</div>
                    <div className="text-2xl font-bold text-orange-600 mb-2">
                      ${depositAmount.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-600">
                      Secure your booking now, pay remaining ${(total - depositAmount).toFixed(2)} at check-in
                    </div>
                  </button>
                </div>
              </div>
              
              <button
                onClick={() => setStep('payment')}
                disabled={!email || !allWaiversSigned}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                Continue to Payment
                <Check className="w-5 h-5" />
              </button>
            </>
          )}
          
          {step === 'payment' && (
            <>
              {/* Split Payment Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg">Payment Methods</h3>
                  <button
                    onClick={handleAddSplitPayment}
                    disabled={remainingAmount <= 0 || splitPayments.length >= 4}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                    Add Payment Method
                  </button>
                </div>
                
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg p-4 mb-4 border-2 border-orange-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">Amount to Pay</div>
                      <div className="text-3xl font-bold text-orange-600">
                        ${amountToPay.toFixed(2)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Remaining</div>
                      <div className={`text-2xl font-bold ${
                        remainingAmount > 0.01 ? 'text-red-600' : 'text-green-600'
                      }`}>
                        ${remainingAmount.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
                
                {splitPayments.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No payment methods added yet</p>
                    <button
                      onClick={handleAddSplitPayment}
                      className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium inline-flex items-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      Add Payment Method
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {splitPayments.map((payment, idx) => (
                      <div key={payment.id} className="bg-white rounded-lg border-2 border-gray-200 p-4">
                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex-1 grid md:grid-cols-2 gap-3">
                            <select
                              value={payment.method}
                              onChange={(e) => setSplitPayments(splitPayments.map(p => 
                                p.id === payment.id ? { ...p, method: e.target.value as any } : p
                              ))}
                              className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500"
                            >
                              <option value="card">Credit/Debit Card</option>
                              <option value="cash">Cash</option>
                              <option value="room_charge">Room Charge</option>
                              <option value="gift_card">Gift Card</option>
                              <option value="points">Loyalty Points</option>
                            </select>
                            
                            <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                              <input
                                type="number"
                                value={payment.amount}
                                onChange={(e) => handleUpdateSplitAmount(payment.id, parseFloat(e.target.value) || 0)}
                                max={remainingAmount + payment.amount}
                                step="0.01"
                                className="w-full pl-8 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500"
                              />
                            </div>
                          </div>
                          
                          <button
                            onClick={() => handleRemoveSplitPayment(payment.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        {/* Payment Method Details */}
                        {payment.method === 'card' && (
                          <div className="space-y-3 pt-3 border-t-2 border-gray-100">
                            <input
                              type="text"
                              placeholder="Card Number"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              maxLength={16}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"
                            />
                            <input
                              type="text"
                              placeholder="Cardholder Name"
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"
                            />
                            <div className="grid grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="MM/YY"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                maxLength={5}
                                className="px-4 py-2 border-2 border-gray-300 rounded-lg"
                              />
                              <input
                                type="text"
                                placeholder="CVV"
                                value={cardCVV}
                                onChange={(e) => setCardCVV(e.target.value)}
                                maxLength={4}
                                className="px-4 py-2 border-2 border-gray-300 rounded-lg"
                              />
                            </div>
                          </div>
                        )}
                        
                        {payment.method === 'room_charge' && (
                          <div className="pt-3 border-t-2 border-gray-100">
                            <input
                              type="text"
                              placeholder="Room Number"
                              value={roomNumber}
                              onChange={(e) => setRoomNumber(e.target.value)}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"
                            />
                          </div>
                        )}
                        
                        {payment.method === 'gift_card' && (
                          <div className="pt-3 border-t-2 border-gray-100">
                            <input
                              type="text"
                              placeholder="Gift Card Number"
                              value={giftCardNumber}
                              onChange={(e) => setGiftCardNumber(e.target.value)}
                              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg"
                            />
                            {giftCardBalance > 0 && (
                              <div className="text-sm text-green-600 mt-2">
                                Available balance: ${giftCardBalance.toFixed(2)}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setStep('review')}
                  className="flex-1 py-4 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300"
                >
                  Back
                </button>
                <button
                  onClick={handleProcessPayment}
                  disabled={isProcessing || remainingAmount > 0.01}
                  className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl"
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing Payment...
                    </span>
                  ) : (
                    `Process Payment • $${amountToPay.toFixed(2)}`
                  )}
                </button>
              </div>
            </>
          )}
          
          {step === 'confirm' && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">
                Booking Confirmed!
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                Your confirmation and tickets have been sent to {email}
              </p>
              
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6 border-2 border-purple-200 mb-8 max-w-2xl mx-auto">
                <div className="grid grid-cols-2 gap-6 text-left">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Booking ID</div>
                    <div className="font-bold text-gray-900">BKG-{Date.now()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Payment Status</div>
                    <div className="font-bold text-green-600">Paid</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Paid</div>
                    <div className="font-bold text-gray-900">${amountToPay.toFixed(2)}</div>
                  </div>
                  {paymentOption === 'deposit' && (
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Balance Due</div>
                      <div className="font-bold text-orange-600">${(total - depositAmount).toFixed(2)}</div>
                    </div>
                  )}
                </div>
              </div>
              
              <button
                onClick={handleComplete}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
              >
                View My Bookings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
