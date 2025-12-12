import React, { useState } from 'react';
import { X, Percent, Tag, AlertCircle, Gift, Ticket, Clock } from 'lucide-react';

interface DiscountModalProps {
  subtotal: number;
  onClose: () => void;
  onApply: (discount: { code: string; type: 'percentage' | 'fixed' | 'bogo'; value: number }) => void;
}

export default function DiscountModal({ subtotal, onClose, onApply }: DiscountModalProps) {
  const [discountCode, setDiscountCode] = useState('');
  const [error, setError] = useState('');

  const handleApplyDiscount = () => {
    if (discountCode.toLowerCase() === 'welcome10') {
      onApply({
        code: 'WELCOME10',
        type: 'percentage',
        value: 10
      });
    } else if (discountCode.toLowerCase() === 'save20') {
      onApply({
        code: 'SAVE20',
        type: 'fixed',
        value: 20
      });
    } else {
      setError('Invalid discount code');
    }
  };

  const predefinedDiscounts = [
    { 
      code: 'WELCOME10',
      description: '10% off entire order',
      type: 'percentage',
      value: 10,
      icon: Gift,
      color: 'text-success-500'
    },
    { 
      code: 'SAVE20',
      description: '$20 off orders over $100',
      type: 'fixed',
      value: 20,
      icon: Tag,
      color: 'text-primary-500'
    },
    { 
      code: 'BOGO50',
      description: '50% off second item',
      type: 'bogo',
      value: 50,
      icon: Ticket,
      color: 'text-secondary-500'
    },
    { 
      code: 'HAPPY2HR',
      description: '20% off during 2-4 PM',
      type: 'percentage',
      value: 20,
      icon: Clock,
      color: 'text-warning-500'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-xl mx-8 rounded-xl overflow-hidden shadow-hard animate-fade-in">
        <div className="p-6 flex justify-between items-center border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">Apply Discount</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Discount Code</label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={discountCode}
                onChange={(e) => {
                  setDiscountCode(e.target.value.toUpperCase());
                  setError('');
                }}
                className="input w-full pl-10"
                placeholder="Enter discount code"
              />
            </div>
            {error && (
              <div className="mt-2 text-sm text-danger-500 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800">Available Discounts</h3>
            <div className="grid grid-cols-2 gap-3">
              {predefinedDiscounts.map((discount) => (
                <button
                  key={discount.code}
                  onClick={() => {
                    setDiscountCode(discount.code);
                    setError('');
                  }}
                  className="bg-white p-4 rounded-lg border border-gray-200 text-left hover:border-primary-300 hover:shadow-soft transition-all duration-200"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center ${discount.color}`}>
                      <discount.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{discount.code}</p>
                      <p className="text-sm text-gray-500">{discount.description}</p>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-primary-600">
                    {discount.type === 'percentage' ? `${discount.value}% off` : `$${discount.value} off`}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200">
          <button
            onClick={handleApplyDiscount}
            disabled={!discountCode}
            className="btn btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Tag className="w-5 h-5" />
            Apply Discount
          </button>
        </div>
      </div>
    </div>
  );
}