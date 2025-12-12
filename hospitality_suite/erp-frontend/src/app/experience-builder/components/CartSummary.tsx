'use client';

import React from 'react';
import { DollarSign, Tag, TrendingUp, Percent, Sparkles, Gift } from 'lucide-react';
import { useExperienceBuilderStore } from '@/store/experience-builder-store';

export default function CartSummary() {
  const { 
    cartItems, 
    subtotal, 
    discounts, 
    tax, 
    total, 
    packageProgress,
    promotions,
    setActiveModal,
  } = useExperienceBuilderStore();
  
  if (cartItems.length === 0) return null;
  
  const eligiblePackage = packageProgress.find(p => p.isEligible);
  const hasPromoCodes = promotions.appliedPromoCodes.length > 0;
  const hasMemberDiscount = promotions.membershipDiscounts.discount > 0;
  const hasAnyDiscounts = discounts > 0;
  
  return (
    <div className="p-4 border-b border-gray-200 bg-gradient-to-b from-purple-50 to-white">
      <div className="flex items-center gap-2 mb-4">
        <DollarSign size={22} className="text-purple-600" />
        <h3 className="text-xl font-bold">Cart Summary</h3>
      </div>
      
      {/* Package Progress */}
      {packageProgress.length > 0 && !eligiblePackage && (
        <div className="mb-4 bg-white rounded-lg p-4 border-2 border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-purple-600" />
            <h4 className="font-bold text-sm">Package Progress</h4>
          </div>
          {packageProgress.map((pkg) => (
            <div key={pkg.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{pkg.name}</span>
                <span className="text-xs text-purple-600 font-bold">Save ${pkg.discount}!</span>
              </div>
              <div className="text-xs text-gray-600 mb-2">{pkg.description}</div>
              {pkg.requirements.map((req, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">{req.category}</span>
                      <span className="font-mono font-bold">
                        {req.current}/{req.required}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          req.current >= req.required
                            ? 'bg-green-500'
                            : 'bg-purple-500'
                        }`}
                        style={{ width: `${Math.min((req.current / req.required) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Eligible Package Alert */}
      {eligiblePackage && (
        <div className="mb-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg p-4 border-2 border-green-400 shadow-lg">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-5 h-5" />
            <h4 className="font-bold">🎉 Package Unlocked!</h4>
          </div>
          <p className="text-sm opacity-90 mb-2">{eligiblePackage.name}</p>
          <div className="bg-white/20 rounded px-2 py-1 inline-block">
            <span className="text-lg font-bold">Save ${eligiblePackage.discount}</span>
          </div>
        </div>
      )}

      {/* Promo Codes Applied */}
      {hasPromoCodes && (
        <div className="mb-4 bg-white rounded-lg p-4 border-2 border-orange-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-orange-600" />
              <h4 className="font-bold text-sm">Active Promo Codes</h4>
            </div>
            <button
              onClick={() => setActiveModal('promo_code')}
              className="text-xs text-orange-600 hover:text-orange-700 font-medium"
            >
              Manage
            </button>
          </div>
          {promotions.appliedPromoCodes.map((promo, idx) => (
            <div key={idx} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
                  <Percent className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <div className="font-mono text-sm font-bold text-gray-900">{promo.code}</div>
                  <div className="text-xs text-gray-500">
                    {promo.type === 'percent' && `${promo.value}% off`}
                    {promo.type === 'fixed' && `$${promo.value} off`}
                    {promo.type === 'free_item' && 'Free item'}
                  </div>
                </div>
              </div>
              <div className="text-sm font-bold text-green-600">
                -${promo.discount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Member Discount */}
      {hasMemberDiscount && (
        <div className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-5 h-5" />
                <h4 className="font-bold text-sm">Member Discount</h4>
              </div>
              <p className="text-xs opacity-90">{promotions.membershipDiscounts.tierLevel} Tier</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">
                -${promotions.membershipDiscounts.discount.toFixed(2)}
              </div>
              <div className="text-xs opacity-75">{promotions.membershipDiscounts.pointsBalance} points</div>
            </div>
          </div>
        </div>
      )}

      {/* Add Promo Code Button */}
      {!hasPromoCodes && (
        <button
          onClick={() => setActiveModal('promo_code')}
          className="w-full mb-4 bg-gradient-to-r from-orange-50 to-pink-50 border-2 border-dashed border-orange-300 rounded-lg p-4 hover:border-orange-500 transition-all group"
        >
          <div className="flex items-center justify-center gap-2 text-orange-600">
            <Tag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Have a promo code?</span>
          </div>
          <div className="text-xs text-gray-500 mt-1">Click to add & save more!</div>
        </button>
      )}
      
      {/* Pricing Breakdown */}
      <div className="space-y-3 bg-white rounded-lg p-4 border-2 border-gray-200">
        {/* Subtotal */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        
        {/* Discounts */}
        {hasAnyDiscounts && (
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">Discounts</span>
            </div>
            <span className="font-bold text-green-600">-${discounts.toFixed(2)}</span>
          </div>
        )}
        
        {/* Subtotal after discount */}
        {hasAnyDiscounts && (
          <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-200">
            <span className="text-gray-600">Discounted Subtotal</span>
            <span className="font-medium text-gray-900">${(subtotal - discounts).toFixed(2)}</span>
          </div>
        )}
        
        {/* Tax */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Tax (8%)</span>
          <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
        </div>
        
        {/* Total */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-purple-300">
          <span className="text-lg font-bold text-gray-900">Total</span>
          <div className="text-right">
            {hasAnyDiscounts && (
              <div className="text-xs text-gray-500 line-through mb-1">
                ${(subtotal + tax).toFixed(2)}
              </div>
            )}
            <div className="text-2xl font-bold text-purple-600">
              ${total.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Savings Badge */}
        {hasAnyDiscounts && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-3 text-center">
            <div className="text-xs text-gray-600 mb-1">You're Saving</div>
            <div className="text-2xl font-bold text-green-600">
              ${discounts.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              ({((discounts / subtotal) * 100).toFixed(0)}% off)
            </div>
          </div>
        )}
      </div>

      {/* Items Count */}
      <div className="mt-4 text-center text-xs text-gray-500">
        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your experience
      </div>
    </div>
  );
}
