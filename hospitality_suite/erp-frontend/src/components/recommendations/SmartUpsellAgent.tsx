'use client';

/**
 * 🎯 SMART UPSELL AGENT
 * 
 * Non-intrusive left-side popup system that intelligently suggests
 * deals at the perfect moment without interrupting the user experience
 */

import React, { useState, useEffect, useCallback } from 'react';
import { X, Sparkles, TrendingUp, Clock, Users, DollarSign, Zap, Gift } from 'lucide-react';
import Image from 'next/image';
import { 
  generateSmartRecommendations, 
  trackRecommendationEvent,
  type SmartRecommendation,
  type RecommendationContext,
  type UserBehavior
} from '@/lib/recommendation-engine';
import toast from 'react-hot-toast';

interface SmartUpsellAgentProps {
  cartItems: any[];
  availableProducts: any[];
  userHistory?: any;
  onAddToCart: (product: any) => void;
  className?: string;
}

export function SmartUpsellAgent({
  cartItems,
  availableProducts,
  userHistory,
  onAddToCart,
  className = '',
}: SmartUpsellAgentProps) {
  const [recommendations, setRecommendations] = useState<SmartRecommendation[]>([]);
  const [currentRecommendation, setCurrentRecommendation] = useState<SmartRecommendation | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [userBehavior, setUserBehavior] = useState<UserBehavior>({
    sessionId: typeof window !== 'undefined' ? window.sessionStorage.getItem('session_id') || Date.now().toString() : Date.now().toString(),
    browsedItems: [],
    cartItems: [],
    timeOnPage: 0,
    scrollDepth: 0,
    interactionCount: 0,
    lastActivity: new Date(),
    deviceType: 'desktop',
  });

  // Track user behavior
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timeOnPage = 0;
    const interval = setInterval(() => {
      timeOnPage += 1;
      setUserBehavior(prev => ({ ...prev, timeOnPage }));
    }, 1000);

    const handleScroll = () => {
      const scrollDepth = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      setUserBehavior(prev => ({ 
        ...prev, 
        scrollDepth,
        interactionCount: prev.interactionCount + 1,
        lastActivity: new Date(),
      }));
    };

    const handleClick = () => {
      setUserBehavior(prev => ({ 
        ...prev, 
        interactionCount: prev.interactionCount + 1,
        lastActivity: new Date(),
      }));
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('click', handleClick);

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  // Update behavior when cart changes
  useEffect(() => {
    setUserBehavior(prev => ({
      ...prev,
      cartItems: cartItems.map(item => item.id || item.title),
    }));
  }, [cartItems]);

  // Generate recommendations
  const generateRecommendations = useCallback(async () => {
    if (availableProducts.length === 0) return;

    const context: RecommendationContext = {
      currentCart: cartItems,
      currentTime: new Date(),
      userBehavior,
      userHistory,
    };

    try {
      const newRecommendations = await generateSmartRecommendations(context, availableProducts);
      setRecommendations(newRecommendations);

      // Show the top recommendation if we don't have one visible
      if (newRecommendations.length > 0 && !currentRecommendation) {
        showNextRecommendation(newRecommendations);
      }
    } catch (error) {
      console.error('Error generating recommendations:', error);
    }
  }, [cartItems, availableProducts, userBehavior, userHistory, currentRecommendation]);

  // Show next recommendation with smart timing
  const showNextRecommendation = useCallback((recs: SmartRecommendation[] = recommendations) => {
    if (recs.length === 0) return;

    // Get the highest priority recommendation that hasn't been shown yet
    const shownIds = new Set(
      JSON.parse(localStorage.getItem('shown_recommendations') || '[]')
    );

    const nextRec = recs.find(rec => !shownIds.has(rec.id));
    
    if (nextRec) {
      // Determine timing based on recommendation type
      const delay = 
        nextRec.bestTimeToShow === 'immediate' ? 0 :
        nextRec.bestTimeToShow === 'after_browse' ? 3000 :
        5000;

      setTimeout(() => {
        setCurrentRecommendation(nextRec);
        setIsVisible(true);
        setIsMinimized(false);

        // Track that it was shown
        trackRecommendationEvent(nextRec.id, 'shown', {
          priority: nextRec.priority,
          type: nextRec.type,
          confidenceScore: nextRec.confidenceScore,
        });

        // Update shown list
        shownIds.add(nextRec.id);
        localStorage.setItem('shown_recommendations', JSON.stringify([...shownIds]));
      }, delay);
    }
  }, [recommendations]);

  // Generate recommendations on cart change
  useEffect(() => {
    generateRecommendations();
  }, [cartItems.length, userBehavior.timeOnPage]);

  // Auto-show recommendations based on behavior
  useEffect(() => {
    // Show recommendation if user is hesitating (browsing for 30+ seconds without adding)
    if (userBehavior.timeOnPage > 30 && cartItems.length === 0 && !currentRecommendation) {
      showNextRecommendation();
    }

    // Show bundle opportunity when cart has 2+ items
    if (cartItems.length >= 2 && !currentRecommendation) {
      const bundleRecs = recommendations.filter(r => r.type === 'bundle');
      if (bundleRecs.length > 0) {
        showNextRecommendation(bundleRecs);
      }
    }
  }, [userBehavior.timeOnPage, cartItems.length, currentRecommendation, recommendations, showNextRecommendation]);

  const handleAddToCart = () => {
    if (!currentRecommendation) return;

    // Find the actual product
    const product = availableProducts.find(p => p.id === currentRecommendation.productId);
    if (product) {
      onAddToCart({
        ...product,
        price: currentRecommendation.discountedPrice || product.price,
        originalPrice: product.price,
        discount: currentRecommendation.savings,
      });

      trackRecommendationEvent(currentRecommendation.id, 'added', {
        productId: product.id,
        savings: currentRecommendation.savings,
      });

      toast.success(`Added ${product.name}! 🎉`, {
        icon: '✨',
        duration: 3000,
      });

      // Show next recommendation after a delay
      setTimeout(() => {
        const remainingRecs = recommendations.filter(r => r.id !== currentRecommendation.id);
        setCurrentRecommendation(null);
        setIsVisible(false);
        
        if (remainingRecs.length > 0) {
          setTimeout(() => showNextRecommendation(remainingRecs), 2000);
        }
      }, 1000);
    }
  };

  const handleDismiss = () => {
    if (currentRecommendation) {
      trackRecommendationEvent(currentRecommendation.id, 'dismissed', {});
    }

    setIsVisible(false);
    
    // Show next recommendation after delay
    setTimeout(() => {
      const remainingRecs = recommendations.filter(r => r.id !== currentRecommendation?.id);
      setCurrentRecommendation(null);
      
      if (remainingRecs.length > 0) {
        setTimeout(() => showNextRecommendation(remainingRecs), 5000);
      }
    }, 500);
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  if (!currentRecommendation) return null;

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return <Zap className="w-4 h-4 text-red-500" />;
      case 'high': return <TrendingUp className="w-4 h-4 text-orange-500" />;
      case 'medium': return <Sparkles className="w-4 h-4 text-yellow-500" />;
      default: return <Gift className="w-4 h-4 text-blue-500" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'bundle': return '🎁 Bundle Deal';
      case 'upsell': return '⬆️ Upgrade';
      case 'cross-sell': return '➕ Add-On';
      case 'time-sensitive': return '⏰ Limited Time';
      default: return '✨ Recommended';
    }
  };

  return (
    <>
      {/* Main Popup - Slides in from left */}
      <div
        className={`
          fixed left-0 top-1/2 -translate-y-1/2 z-50
          transition-all duration-500 ease-out
          ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}
          ${isMinimized ? 'w-16' : 'w-96'}
          ${className}
        `}
        style={{
          pointerEvents: isVisible ? 'auto' : 'none',
        }}
      >
        <div className="relative">
          {/* Minimized State */}
          {isMinimized && (
            <button
              onClick={handleMinimize}
              className="
                w-16 h-16 rounded-r-2xl 
                bg-gradient-to-r from-purple-600 to-pink-600
                text-white shadow-2xl
                flex items-center justify-center
                hover:from-purple-700 hover:to-pink-700
                transition-all duration-300
                animate-pulse
              "
            >
              <Sparkles className="w-6 h-6" />
            </button>
          )}

          {/* Expanded State */}
          {!isMinimized && (
            <div className="
              bg-white rounded-r-2xl shadow-2xl
              overflow-hidden border-l-4
              max-h-[90vh] overflow-y-auto
            "
            style={{
              borderLeftColor: 
                currentRecommendation.priority === 'urgent' ? '#ef4444' :
                currentRecommendation.priority === 'high' ? '#f97316' :
                currentRecommendation.priority === 'medium' ? '#eab308' : '#3b82f6'
            }}
            >
              {/* Header */}
              <div className={`
                p-4 text-white
                ${currentRecommendation.priority === 'urgent' ? 'bg-gradient-to-r from-red-600 to-orange-600' :
                  currentRecommendation.priority === 'high' ? 'bg-gradient-to-r from-orange-600 to-pink-600' :
                  currentRecommendation.priority === 'medium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                  'bg-gradient-to-r from-blue-600 to-purple-600'
                }
              `}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getPriorityIcon(currentRecommendation.priority)}
                    <span className="text-xs font-bold uppercase tracking-wide">
                      {getTypeLabel(currentRecommendation.type)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={handleMinimize}
                      className="p-1 hover:bg-white/20 rounded transition-colors"
                      title="Minimize"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <button
                      onClick={handleDismiss}
                      className="p-1 hover:bg-white/20 rounded transition-colors"
                      title="Dismiss"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="text-sm opacity-90">
                      {currentRecommendation.confidenceScore}% Perfect Match
                    </div>
                  </div>
                  {currentRecommendation.expiresAt && (
                    <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3" />
                      <CountdownTimer expiresAt={currentRecommendation.expiresAt} />
                    </div>
                  )}
                </div>
              </div>

              {/* Product Image */}
              {currentRecommendation.productImage && (
                <div className="relative w-full h-48 bg-gray-100">
                  <Image
                    src={currentRecommendation.productImage}
                    alt={currentRecommendation.productName}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  
                  {/* Discount Badge */}
                  {currentRecommendation.discountPercentage && (
                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                      {currentRecommendation.discountPercentage}% OFF
                    </div>
                  )}
                </div>
              )}

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Product Name */}
                <h3 className="text-xl font-bold text-gray-900">
                  {currentRecommendation.productName}
                </h3>

                {/* Personalized Message */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <p className="text-sm text-purple-900 font-medium">
                    ✨ {currentRecommendation.personalizedMessage}
                  </p>
                </div>

                {/* Pricing */}
                <div className="flex items-center gap-3">
                  {currentRecommendation.discountedPrice ? (
                    <>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-green-600">
                          ${currentRecommendation.discountedPrice.toFixed(2)}
                        </span>
                        <span className="text-lg text-gray-400 line-through">
                          ${currentRecommendation.originalPrice.toFixed(2)}
                        </span>
                      </div>
                      {currentRecommendation.savings && (
                        <div className="ml-auto bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                          Save ${currentRecommendation.savings.toFixed(2)}
                        </div>
                      )}
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-gray-900">
                      ${currentRecommendation.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                {/* Social Proof */}
                {currentRecommendation.socialProof && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{currentRecommendation.socialProof}</span>
                  </div>
                )}

                {/* Scarcity Message */}
                {currentRecommendation.scarcityMessage && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-2">
                    <p className="text-xs text-orange-900 font-medium text-center">
                      ⚡ {currentRecommendation.scarcityMessage}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleAddToCart}
                    className="
                      w-full py-3 px-4 rounded-xl font-bold text-white
                      bg-gradient-to-r from-green-600 to-emerald-600
                      hover:from-green-700 hover:to-emerald-700
                      transform hover:scale-105 active:scale-95
                      transition-all duration-200
                      shadow-lg hover:shadow-xl
                      flex items-center justify-center gap-2
                    "
                  >
                    <DollarSign className="w-5 h-5" />
                    Yes! Add to Cart
                  </button>
                  
                  <button
                    onClick={handleDismiss}
                    className="
                      w-full py-2 px-4 rounded-xl font-medium text-gray-700
                      bg-gray-100 hover:bg-gray-200
                      transition-colors duration-200
                    "
                  >
                    Maybe Later
                  </button>
                </div>

                {/* Recommendation Reason */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-500 text-center">
                    {currentRecommendation.reason}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// Countdown Timer Component
function CountdownTimer({ expiresAt }: { expiresAt: Date }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const expiry = new Date(expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft('Expired');
        clearInterval(interval);
      } else {
        const minutes = Math.floor(diff / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${minutes}:${seconds.toString().padStart(2, '0')}`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt]);

  return <span>{timeLeft}</span>;
}









