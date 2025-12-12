'use client';

/**
 * Five Star Parks & Attractions - GameCard System
 * Customized for 7 brands across 24 locations
 */

import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  Star,
  CreditCard,
  DollarSign,
  Users,
  TrendingUp,
  Zap,
  Gift,
  ChevronRight,
  Phone,
  Globe
} from 'lucide-react';
import { FIVE_STAR_BRANDS, CARD_TYPES, TOPUP_PACKAGES, STATS, getAllLocations } from '@/data/five-star-parks';

export default function FiveStarParksGameCard() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const filteredLocations = getAllLocations().filter(loc => {
    if (selectedBrand) {
      const brand = FIVE_STAR_BRANDS.find(b => b.name === selectedBrand);
      if (!brand) return false;
      return brand.locations.some(l => l.name === loc.name);
    }
    if (selectedState) return loc.state === selectedState;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <Star className="text-yellow-500" size={48} />
              Five Star Parks & Attractions
            </h1>
            <p className="text-xl text-gray-600">Complete GameCard System - Demo Ready</p>
            <div className="flex items-center gap-6 mt-3">
              <div className="flex items-center gap-2 text-sm">
                <Building2 size={16} className="text-purple-600" />
                <span className="font-semibold">{STATS.total_brands} Brands</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-blue-600" />
                <span className="font-semibold">{STATS.total_locations} Locations</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Star size={16} className="text-yellow-600" />
                <span className="font-semibold">{STATS.states_covered.length} States</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Showcase */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Building2 size={28} className="text-purple-600" />
          Portfolio Brands
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {FIVE_STAR_BRANDS.map((brand) => (
            <button
              key={brand.name}
              onClick={() => setSelectedBrand(selectedBrand === brand.name ? null : brand.name)}
              className={`
                p-6 rounded-xl border-2 transition-all duration-200 text-left group
                ${selectedBrand === brand.name
                  ? 'border-purple-500 bg-purple-50 shadow-lg scale-105'
                  : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
                }
              `}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-white text-xl"
                  style={{ backgroundColor: brand.primary_color }}
                >
                  {brand.name.charAt(0)}
                </div>
                <ChevronRight
                  size={20}
                  className={`transition-transform ${selectedBrand === brand.name ? 'rotate-90' : ''}`}
                />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-1">{brand.name}</h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{brand.description}</p>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-400" />
                <span className="text-sm font-semibold" style={{ color: brand.primary_color }}>
                  {brand.locations.length} {brand.locations.length === 1 ? 'Location' : 'Locations'}
                </span>
              </div>
            </button>
          ))}
        </div>

        {selectedBrand && (
          <div className="mt-6 p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border-2 border-purple-200">
            <h3 className="font-bold text-lg text-gray-900 mb-4">
              {selectedBrand} Locations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {FIVE_STAR_BRANDS.find(b => b.name === selectedBrand)?.locations.map((loc) => (
                <div key={loc.name} className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2">{loc.name}</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>{loc.address}</p>
                    <p>{loc.city}, {loc.state} {loc.zip}</p>
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100">
                      <Phone size={14} />
                      <span className="font-medium">{loc.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe size={14} />
                      <a href={loc.website} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline font-medium">
                        Visit Website
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Card Types */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <CreditCard size={28} className="text-blue-600" />
          GameCard Types
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {CARD_TYPES.map((card) => (
            <div
              key={card.code}
              className="relative group overflow-hidden rounded-xl border-2 border-gray-200 hover:border-purple-400 transition-all duration-200 hover:shadow-lg"
            >
              <div
                className="h-48 p-6 flex flex-col justify-between text-white relative overflow-hidden"
                style={{ backgroundColor: card.color }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative z-10">
                  <div className="text-xs uppercase tracking-wide opacity-90 mb-1">Five Star Parks</div>
                  <div className="font-bold text-lg">{card.name}</div>
                </div>
                <div className="relative z-10">
                  {card.price > 0 ? (
                    <>
                      <div className="text-2xl font-bold">${card.price}</div>
                      <div className="text-xs opacity-90">Annual Membership</div>
                    </>
                  ) : (
                    <>
                      <div className="text-2xl font-bold">FREE</div>
                      <div className="text-xs opacity-90">No Membership Fee</div>
                    </>
                  )}
                </div>
              </div>
              <div className="p-4 bg-white">
                <div className="mb-3">
                  <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    <Gift size={12} />
                    {card.bonus_percentage}% Bonus
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{card.description}</p>
                <div className="space-y-1">
                  {card.benefits.slice(0, 3).map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                      <ChevronRight size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Topup Packages */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Zap size={28} className="text-yellow-600" />
          Value Card Packages
          <span className="text-sm font-normal text-gray-500 ml-2">(Real Five Star Parks Pricing)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {TOPUP_PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className="relative group"
            >
              {pkg.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-white text-xs font-bold shadow-lg z-10"
                  style={{ backgroundColor: pkg.badge_color }}
                >
                  {pkg.badge}
                </div>
              )}
              <div className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-xl transition-all duration-200 group-hover:scale-105">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900 mb-1">
                    ${pkg.amount}
                  </div>
                  <div className="text-sm text-gray-500 mb-4">You Pay</div>
                  
                  <div className="flex items-center justify-center gap-2 my-4">
                    <div className="h-px bg-gray-300 flex-1"></div>
                    <TrendingUp size={20} className="text-green-500" />
                    <div className="h-px bg-gray-300 flex-1"></div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 mb-4">
                    <div className="text-xs text-green-700 font-medium mb-1">YOU GET</div>
                    <div className="text-5xl font-bold text-green-600 mb-1">
                      ${pkg.total}
                    </div>
                    <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-200 text-green-800 rounded-full text-xs font-bold">
                      +${pkg.bonus} BONUS
                    </div>
                  </div>
                  
                  <div className="text-sm font-semibold text-purple-600">
                    Save {pkg.savings}!
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-6 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="bg-white p-3 rounded-lg">
              <Star className="text-yellow-500" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Works at All Locations!</h3>
              <p className="text-sm text-gray-700">
                Load your card at any Five Star Parks location and use it at all {STATS.total_locations} locations across {STATS.states_covered.length} states. 
                Complete cross-brand compatibility - one card for everything!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Preview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-bold">24</div>
              <div className="text-sm opacity-90">Total Locations</div>
            </div>
            <MapPin size={32} className="opacity-50" />
          </div>
          <div className="text-xs opacity-75">
            Across {STATS.states_covered.length} states
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-bold">7</div>
              <div className="text-sm opacity-90">Brands</div>
            </div>
            <Building2 size={32} className="opacity-50" />
          </div>
          <div className="text-xs opacity-75">
            Complete portfolio coverage
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-bold">5</div>
              <div className="text-sm opacity-90">Card Types</div>
            </div>
            <CreditCard size={32} className="opacity-50" />
          </div>
          <div className="text-xs opacity-75">
            From Standard to Gold Elite
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-600 to-orange-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-bold">50%</div>
              <div className="text-sm opacity-90">Max Bonus</div>
            </div>
            <Gift size={32} className="opacity-50" />
          </div>
          <div className="text-xs opacity-75">
            On $200 value card
          </div>
        </div>
      </div>

      {/* Demo CTA */}
      <div className="mt-8 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 text-white rounded-2xl p-8 shadow-2xl">
        <div className="text-center">
          <Star className="mx-auto mb-4 text-yellow-300" size={48} />
          <h2 className="text-3xl font-bold mb-2">Ready for Your Demo!</h2>
          <p className="text-lg mb-6 opacity-90">
            Complete GameCard system customized for Five Star Parks & Attractions
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-2">
              <CreditCard size={24} />
              Issue New Card
            </button>
            <button className="bg-purple-800 text-white px-8 py-4 rounded-xl font-bold hover:bg-purple-900 transition-colors shadow-lg flex items-center gap-2">
              <Zap size={24} />
              Start Top-up
            </button>
          </div>
          <p className="text-sm mt-4 opacity-75">
            ✅ 7 Brands · ✅ 24 Locations · ✅ Real Pricing · ✅ Cross-Brand Compatible
          </p>
        </div>
      </div>
    </div>
  );
}







