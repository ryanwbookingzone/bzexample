'use client';

import React, { useState } from 'react';
import { X, Tag, Percent, Check, AlertCircle, Sparkles, TrendingDown } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';
import toast from 'react-hot-toast';

interface PromoCodeModalProps {
  onClose: () => void;
}

export default function PromoCodeModal({ onClose }: PromoCodeModalProps) {
  const { promotions, applyPromoCode, removePromoCode, subtotal, calculatePricing } = useExperienceBuilderStore();
  const [promoCode, setPromoCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  // Sample available promo codes (in production, these would come from API)
  const availablePromoCodes = [
    {
      code: 'SUMMER20',
      type: 'Percentage Off',
      value: '20%',
      description: '20% off all packages',
      minSpend: 100,
      expiresAt: '2025-08-31',
      isValid: true,
    },
    {
      code: 'SAVE50',
      type: 'Fixed Amount',
      value: '$50',
      description: '$50 off orders over $200',
      minSpend: 200,
      expiresAt: '2025-12-31',
      isValid: true,
    },
    {
      code: 'FREEFOOD',
      type: 'Free Item',
      value: 'Free',
      description: 'Free food item with any package',
      minSpend: 0,
      expiresAt: '2025-12-31',
      isValid: true,
    },
    {
      code: 'EARLYBIRD',
      type: 'Percentage Off',
      value: '15%',
      description: 'Early bird discount - book 7+ days in advance',
      minSpend: 50,
      expiresAt: '2025-12-31',
      isValid: true,
    },
  ];

  const handleApplyCode = async () => {
    if (!promoCode.trim()) {
      toast.error('Please enter a promo code');
      return;
    }

    setIsApplying(true);

    try {
      const success = await applyPromoCode(promoCode.toUpperCase());
      
      if (success) {
        toast.success('🎉 Promo code applied successfully!');
        setPromoCode('');
        calculatePricing();
      } else {
        toast.error('Invalid or expired promo code');
      }
    } catch (error) {
      toast.error('Failed to apply promo code');
    } finally {
      setIsApplying(false);
    }
  };

  const handleRemoveCode = (code: string) => {
    removePromoCode(code);
    calculatePricing();
    toast.success('Promo code removed');
  };

  const handleQuickApply = async (code: string) => {
    setPromoCode(code);
    setIsApplying(true);

    try {
      const success = await applyPromoCode(code);
      
      if (success) {
        toast.success('🎉 Promo code applied!');
        setPromoCode('');
      }
    } catch (error) {
      toast.error('Failed to apply promo code');
    } finally {
      setIsApplying(false);
    }
  };

  const totalSavings = promotions.appliedPromoCodes.reduce((sum, code) => sum + code.discount, 0);
  const canApplyMore = promotions.appliedPromoCodes.length < 3; // Max 3 promo codes

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-pink-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Tag className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">Promo Codes & Discounts</h2>
              <p className="text-orange-100 text-sm">
                {totalSavings > 0 ? `Saving $${totalSavings.toFixed(2)}` : 'Enter a code to save'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Input Section */}
          <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-lg p-6 border-2 border-orange-200">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Have a promo code?
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && handleApplyCode()}
                placeholder="Enter code (e.g., SUMMER20)"
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 uppercase font-mono"
                disabled={!canApplyMore}
              />
              <button
                onClick={handleApplyCode}
                disabled={isApplying || !canApplyMore}
                className="px-6 py-3 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-lg hover:from-orange-700 hover:to-pink-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isApplying ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Applying...
                  </>
                ) : (
                  <>
                    <Tag className="w-5 h-5" />
                    Apply
                  </>
                )}
              </button>
            </div>
            {!canApplyMore && (
              <p className="text-xs text-orange-700 mt-2">
                Maximum 3 promo codes can be applied per order
              </p>
            )}
          </div>

          {/* Applied Codes */}
          {promotions.appliedPromoCodes.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                Applied Codes ({promotions.appliedPromoCodes.length})
              </h3>
              {promotions.appliedPromoCodes.map((code, idx) => (
                <div
                  key={idx}
                  className="bg-green-50 border-2 border-green-300 rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <Percent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-mono font-bold text-lg text-gray-900">{code.code}</div>
                      <div className="text-sm text-gray-600">
                        {code.type === 'percent' && `${code.value}% off`}
                        {code.type === 'fixed' && `$${code.value} off`}
                        {code.type === 'free_item' && 'Free item'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        -${code.discount.toFixed(2)}
                      </div>
                      <div className="text-xs text-gray-500">You save</div>
                    </div>
                    <button
                      onClick={() => handleRemoveCode(code.code)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                      title="Remove code"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Membership Discount */}
          {promotions.membershipDiscounts.discount > 0 && (
            <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Member Discount</div>
                    <div className="text-sm text-gray-600">
                      {promotions.membershipDiscounts.tierLevel} Tier - {promotions.membershipDiscounts.pointsBalance} points
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">
                    -${promotions.membershipDiscounts.discount.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500">Auto-applied</div>
                </div>
              </div>
            </div>
          )}

          {/* Available Codes */}
          <div className="space-y-3">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-orange-600" />
              Available Codes
            </h3>
            <div className="grid gap-3">
              {availablePromoCodes.map((code, idx) => {
                const isApplied = promotions.appliedPromoCodes.some(c => c.code === code.code);
                const meetsMinSpend = subtotal >= code.minSpend;

                return (
                  <div
                    key={idx}
                    className={`border-2 rounded-lg p-4 transition-all ${
                      isApplied
                        ? 'bg-gray-100 border-gray-300 opacity-50'
                        : meetsMinSpend
                        ? 'bg-white border-orange-300 hover:border-orange-500 hover:shadow-lg'
                        : 'bg-gray-50 border-gray-200 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="font-mono font-bold text-lg text-gray-900 bg-yellow-100 px-3 py-1 rounded">
                            {code.code}
                          </div>
                          <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full font-medium">
                            {code.type}
                          </span>
                        </div>
                        <div className="text-sm text-gray-700 mb-1">{code.description}</div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          {code.minSpend > 0 && (
                            <span>Min. spend: ${code.minSpend}</span>
                          )}
                          <span>Expires: {code.expiresAt}</span>
                        </div>
                        {!meetsMinSpend && (
                          <div className="mt-2 bg-yellow-50 border border-yellow-200 rounded px-2 py-1 text-xs text-yellow-800 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Add ${(code.minSpend - subtotal).toFixed(2)} more to use this code
                          </div>
                        )}
                      </div>
                      <div className="ml-4">
                        {isApplied ? (
                          <div className="px-4 py-2 bg-gray-300 text-gray-600 rounded-lg font-medium text-sm flex items-center gap-2">
                            <Check className="w-4 h-4" />
                            Applied
                          </div>
                        ) : meetsMinSpend && canApplyMore ? (
                          <button
                            onClick={() => handleQuickApply(code.code)}
                            disabled={isApplying}
                            className="px-4 py-2 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-lg hover:from-orange-700 hover:to-pink-700 font-medium text-sm disabled:opacity-50"
                          >
                            Apply
                          </button>
                        ) : (
                          <div className="px-4 py-2 bg-gray-200 text-gray-500 rounded-lg font-medium text-sm">
                            {!canApplyMore ? 'Max codes' : 'Not eligible'}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Total Savings */}
          {totalSavings > 0 && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Total Savings</div>
                  <div className="text-3xl font-bold text-green-600">${totalSavings.toFixed(2)}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">Order Total</div>
                  <div className="text-lg font-bold text-gray-900 line-through">${subtotal.toFixed(2)}</div>
                  <div className="text-2xl font-bold text-green-600">
                    ${(subtotal - totalSavings).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-200 p-6 bg-gray-50 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            {totalSavings > 0 ? (
              <span className="font-medium text-green-600">
                🎉 You're saving ${totalSavings.toFixed(2)}!
              </span>
            ) : (
              <span>Enter a promo code to start saving</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-lg hover:from-orange-700 hover:to-pink-700 font-medium"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}




