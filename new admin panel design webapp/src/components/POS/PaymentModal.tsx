import React, { useState } from 'react';
import { X, CreditCard, DollarSign, Receipt, Gift, Smartphone, QrCode, Check, ArrowRight } from 'lucide-react';
import { PaymentDetails } from '../../types';
import { Decimal } from 'decimal.js';

interface PaymentModalProps {
  amount: number;
  onClose: () => void;
  onComplete: (details: PaymentDetails) => void;
}

export default function PaymentModal({ amount, onClose, onComplete }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentDetails['method']>('cash');
  const [cashTendered, setCashTendered] = useState<string>('');
  const [cardType, setCardType] = useState<string>('');
  const [last4, setLast4] = useState<string>('');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  const handleComplete = async () => {
    setProcessing(true);
    
    const details: PaymentDetails = {
      method: paymentMethod,
      amount: new Decimal(amount),
      cardType,
      last4,
      authCode: Math.random().toString(36).slice(2, 8).toUpperCase(),
      reference: Date.now().toString(),
      cashTendered: cashTendered ? new Decimal(cashTendered) : undefined,
      changeGiven: cashTendered ? new Decimal(cashTendered).minus(amount) : undefined
    };

    await new Promise(resolve => setTimeout(resolve, 1500));
    setProcessing(false);
    setSuccess(true);
    
    setTimeout(() => {
      onComplete(details);
    }, 1500);
  };

  const quickAmounts = [
    amount,
    Math.ceil(amount / 5) * 5,
    Math.ceil(amount / 10) * 10,
    Math.ceil(amount / 20) * 20,
    Math.ceil(amount / 50) * 50,
    Math.ceil(amount / 100) * 100
  ].filter((value, index, self) => self.indexOf(value) === index);

  const paymentMethods = [
    { id: 'cash', name: 'Cash', icon: DollarSign, color: 'text-success-500' },
    { id: 'card', name: 'Card', icon: CreditCard, color: 'text-primary-500' },
    { id: 'mobile', name: 'Mobile', icon: Smartphone, color: 'text-secondary-500' },
    { id: 'gift_card', name: 'Gift Card', icon: Gift, color: 'text-warning-500' },
    { id: 'qr', name: 'QR Code', icon: QrCode, color: 'text-gray-500' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-xl mx-8 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        {!success ? (
          <>
            <div className="p-6 flex justify-between items-center border-b border-gray-200">
              <h2 className="text-2xl font-semibold text-gray-800">Payment</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="h-6 w-6" />
              </button>
            </div>

            {step === 1 ? (
              <div className="p-6">
                <div className="text-center mb-8">
                  <p className="text-gray-500 mb-2">Amount Due</p>
                  <p className="text-4xl font-bold text-primary-600">${amount.toFixed(2)}</p>
                </div>

                <div className="grid grid-cols-5 gap-3 mb-8">
                  {paymentMethods.map(method => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as PaymentDetails['method'])}
                      className={`pos-payment-method ${
                        paymentMethod === method.id
                          ? 'pos-payment-method-active'
                          : ''
                      }`}
                    >
                      <method.icon className={`w-6 h-6 ${method.color}`} />
                      <span className="text-sm font-medium text-gray-700">{method.name}</span>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
                >
                  <ArrowRight className="w-5 h-5" />
                  Continue
                </button>
              </div>
            ) : (
              <div className="p-6">
                {paymentMethod === 'cash' && (
                  <>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Cash Tendered</label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                          type="number"
                          step="0.01"
                          value={cashTendered}
                          onChange={(e) => setCashTendered(e.target.value)}
                          className="input pl-10 text-lg"
                          placeholder="0.00"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-6">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => setCashTendered(amount.toString())}
                          className="pos-payment-method"
                        >
                          ${amount.toFixed(2)}
                        </button>
                      ))}
                    </div>

                    {parseFloat(cashTendered) > amount && (
                      <div className="bg-success-50 border border-success-200 p-4 rounded-lg mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-success-700 font-medium">Change Due</span>
                          <span className="font-medium text-success-700">
                            ${(parseFloat(cashTendered) - amount).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                  </>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Card Type</label>
                      <select
                        value={cardType}
                        onChange={(e) => setCardType(e.target.value)}
                        className="input"
                      >
                        <option value="">Select card type</option>
                        <option value="visa">Visa</option>
                        <option value="mastercard">Mastercard</option>
                        <option value="amex">American Express</option>
                        <option value="discover">Discover</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last 4 Digits</label>
                      <input
                        type="text"
                        maxLength={4}
                        value={last4}
                        onChange={(e) => setLast4(e.target.value.replace(/\D/g, ''))}
                        className="input"
                        placeholder="1234"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'mobile' && (
                  <div className="text-center py-8">
                    <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                      <QrCode className="w-24 h-24 text-gray-400" />
                    </div>
                    <p className="text-gray-700 mb-2">Scan with your mobile device</p>
                    <p className="text-sm text-gray-500">Point your camera at the QR code to complete payment</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="btn btn-outline flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleComplete}
                    disabled={processing || (paymentMethod === 'cash' && !cashTendered)}
                    className="btn btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Receipt className="w-5 h-5" />
                        Complete Payment
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto bg-success-100 rounded-full flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-success-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Payment Successful</h2>
            <p className="text-gray-500 mb-6">Your payment of ${amount.toFixed(2)} has been processed successfully.</p>
            <button
              onClick={() => onComplete({
                method: paymentMethod,
                amount: new Decimal(amount),
                cardType,
                last4,
                authCode: Math.random().toString(36).slice(2, 8).toUpperCase(),
                reference: Date.now().toString(),
                cashTendered: cashTendered ? new Decimal(cashTendered) : undefined,
                changeGiven: cashTendered ? new Decimal(cashTendered).minus(amount) : undefined
              })}
              className="btn btn-primary w-full"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};