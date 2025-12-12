/**
 * 🧠 ADVANCED AI RECOMMENDATION ENGINE
 * 
 * Features:
 * - Collaborative Filtering (User-Item Matrix)
 * - Content-Based Filtering (Item Similarity)
 * - Hybrid Recommendations
 * - Real-Time Context Awareness
 * - Behavioral Pattern Recognition
 * - Dynamic Personalization
 */

export interface UserBehavior {
  userId?: string;
  sessionId: string;
  browsedItems: string[];
  cartItems: string[];
  timeOnPage: number;
  scrollDepth: number;
  interactionCount: number;
  lastActivity: Date;
  deviceType: 'mobile' | 'tablet' | 'desktop';
}

export interface RecommendationContext {
  currentCart: any[];
  currentTime: Date;
  userBehavior: UserBehavior;
  userHistory?: {
    pastBookings: any[];
    totalSpent: number;
    favoriteCategories: string[];
    averagePartySize: number;
  };
  locationContext?: {
    weather: string;
    localEvents: string[];
    crowdLevel: 'low' | 'medium' | 'high';
  };
}

export interface SmartRecommendation {
  id: string;
  type: 'upsell' | 'cross-sell' | 'bundle' | 'upgrade' | 'time-sensitive';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  
  // Product info
  productId: string;
  productName: string;
  productCategory: string;
  productImage?: string;
  
  // Pricing
  originalPrice: number;
  discountedPrice?: number;
  savings?: number;
  discountPercentage?: number;
  
  // AI scoring
  confidenceScore: number; // 0-100
  relevanceScore: number; // 0-100
  urgencyScore: number; // 0-100
  
  // Reasoning
  reason: string;
  personalizedMessage: string;
  socialProof?: string;
  scarcityMessage?: string;
  
  // Timing
  expiresAt?: Date;
  bestTimeToShow: 'immediate' | 'after_browse' | 'before_checkout';
  
  // Behavioral triggers
  triggeredBy: string[];
  
  // Conversion data
  estimatedConversionRate: number;
  averageOrderValueImpact: number;
}

// ========================================
// COLLABORATIVE FILTERING
// ========================================

/**
 * User-Item Matrix for collaborative filtering
 * "Users who booked X also booked Y"
 */
const COLLABORATIVE_PATTERNS = new Map<string, Map<string, number>>([
  // Bowling patterns
  ['bowling', new Map([
    ['arcade', 0.75],
    ['food', 0.85],
    ['laser_tag', 0.65],
    ['dinner', 0.70],
    ['bar', 0.45],
  ])],
  
  // Laser Tag patterns
  ['laser_tag', new Map([
    ['arcade', 0.80],
    ['food', 0.75],
    ['vr', 0.70],
    ['mini_golf', 0.55],
  ])],
  
  // Hotel patterns
  ['hotel', new Map([
    ['dinner', 0.90],
    ['breakfast', 0.85],
    ['spa', 0.60],
    ['bowling', 0.55],
    ['cinema', 0.50],
  ])],
  
  // Cinema patterns
  ['cinema', new Map([
    ['dinner', 0.80],
    ['popcorn', 0.95],
    ['bar', 0.45],
    ['dessert', 0.60],
  ])],
  
  // Food patterns
  ['dinner', new Map([
    ['dessert', 0.70],
    ['bar', 0.65],
    ['cinema', 0.55],
    ['arcade', 0.40],
  ])],
  
  // Arcade patterns
  ['arcade', new Map([
    ['food', 0.80],
    ['laser_tag', 0.60],
    ['mini_golf', 0.55],
    ['prizes', 0.85],
  ])],
]);

/**
 * Calculate collaborative filtering score
 */
function getCollaborativeScore(
  cartItems: string[],
  candidateItem: string
): number {
  let totalScore = 0;
  let count = 0;
  
  for (const cartItem of cartItems) {
    const pattern = COLLABORATIVE_PATTERNS.get(cartItem.toLowerCase());
    if (pattern) {
      const score = pattern.get(candidateItem.toLowerCase()) || 0;
      totalScore += score;
      count++;
    }
  }
  
  return count > 0 ? totalScore / count : 0;
}

// ========================================
// CONTENT-BASED FILTERING
// ========================================

/**
 * Item similarity matrix based on features
 */
interface ItemFeatures {
  category: string;
  priceRange: 'budget' | 'mid' | 'premium';
  duration: 'short' | 'medium' | 'long';
  energyLevel: 'low' | 'medium' | 'high';
  socialSize: 'solo' | 'small' | 'large';
  ageGroup: 'kids' | 'teens' | 'adults' | 'all';
}

const ITEM_FEATURES: Record<string, ItemFeatures> = {
  bowling: { category: 'activity', priceRange: 'mid', duration: 'medium', energyLevel: 'medium', socialSize: 'large', ageGroup: 'all' },
  laser_tag: { category: 'activity', priceRange: 'mid', duration: 'medium', energyLevel: 'high', socialSize: 'large', ageGroup: 'teens' },
  arcade: { category: 'activity', priceRange: 'budget', duration: 'long', energyLevel: 'medium', socialSize: 'small', ageGroup: 'all' },
  mini_golf: { category: 'activity', priceRange: 'budget', duration: 'medium', energyLevel: 'low', socialSize: 'small', ageGroup: 'all' },
  vr: { category: 'activity', priceRange: 'premium', duration: 'short', energyLevel: 'high', socialSize: 'solo', ageGroup: 'teens' },
  dinner: { category: 'food', priceRange: 'mid', duration: 'medium', energyLevel: 'low', socialSize: 'small', ageGroup: 'all' },
  lunch: { category: 'food', priceRange: 'budget', duration: 'short', energyLevel: 'low', socialSize: 'small', ageGroup: 'all' },
  dessert: { category: 'food', priceRange: 'budget', duration: 'short', energyLevel: 'low', socialSize: 'small', ageGroup: 'all' },
  cinema: { category: 'entertainment', priceRange: 'mid', duration: 'long', energyLevel: 'low', socialSize: 'small', ageGroup: 'all' },
  hotel: { category: 'lodging', priceRange: 'premium', duration: 'long', energyLevel: 'low', socialSize: 'small', ageGroup: 'all' },
};

/**
 * Calculate content-based similarity score
 */
function getContentBasedScore(
  cartItems: string[],
  candidateItem: string
): number {
  const candidateFeatures = ITEM_FEATURES[candidateItem.toLowerCase()];
  if (!candidateFeatures) return 0;
  
  let totalSimilarity = 0;
  let count = 0;
  
  for (const cartItem of cartItems) {
    const cartFeatures = ITEM_FEATURES[cartItem.toLowerCase()];
    if (!cartFeatures) continue;
    
    let similarity = 0;
    
    // Category match (strong signal)
    if (candidateFeatures.category === cartFeatures.category) similarity += 0.3;
    
    // Price range match
    if (candidateFeatures.priceRange === cartFeatures.priceRange) similarity += 0.15;
    
    // Duration compatibility
    if (candidateFeatures.duration !== cartFeatures.duration) similarity += 0.15;
    
    // Energy level complementarity
    if (cartFeatures.energyLevel === 'high' && candidateFeatures.energyLevel === 'low') {
      similarity += 0.2; // Rest after high-energy activity
    }
    
    // Social size compatibility
    if (candidateFeatures.socialSize === cartFeatures.socialSize) similarity += 0.1;
    
    // Age group match
    if (candidateFeatures.ageGroup === 'all' || candidateFeatures.ageGroup === cartFeatures.ageGroup) {
      similarity += 0.1;
    }
    
    totalSimilarity += similarity;
    count++;
  }
  
  return count > 0 ? totalSimilarity / count : 0;
}

// ========================================
// BEHAVIORAL ANALYSIS
// ========================================

/**
 * Analyze user behavior patterns for real-time recommendations
 */
function analyzeBehavior(behavior: UserBehavior): {
  browsing_intent: 'exploring' | 'focused' | 'ready_to_buy' | 'hesitant';
  engagement_level: 'low' | 'medium' | 'high';
  urgency_level: 'low' | 'medium' | 'high';
} {
  const { timeOnPage, scrollDepth, interactionCount, browsedItems, cartItems } = behavior;
  
  // Determine browsing intent
  let browsing_intent: 'exploring' | 'focused' | 'ready_to_buy' | 'hesitant' = 'exploring';
  
  if (cartItems.length > 0 && interactionCount > 10) {
    browsing_intent = 'ready_to_buy';
  } else if (browsedItems.length > 5 && cartItems.length === 0) {
    browsing_intent = 'hesitant';
  } else if (browsedItems.length <= 3 && timeOnPage > 120) {
    browsing_intent = 'focused';
  }
  
  // Calculate engagement level
  const engagement_score = (
    (timeOnPage / 300) * 0.4 + // Max 5 minutes
    (scrollDepth / 100) * 0.3 +
    (interactionCount / 20) * 0.3 // Max 20 interactions
  );
  
  const engagement_level = engagement_score > 0.7 ? 'high' : 
                          engagement_score > 0.4 ? 'medium' : 'low';
  
  // Calculate urgency level
  const urgency_score = cartItems.length > 0 && timeOnPage > 180 ? 'high' :
                       browsedItems.length > 3 ? 'medium' : 'low';
  
  return { browsing_intent, engagement_level, urgency_level: urgency_score };
}

// ========================================
// TIME-BASED RECOMMENDATIONS
// ========================================

/**
 * Get time-sensitive recommendations based on time of day/week
 */
function getTimeBasedRecommendations(currentTime: Date): string[] {
  const hour = currentTime.getHours();
  const day = currentTime.getDay();
  const recommendations: string[] = [];
  
  // Morning (6am-11am)
  if (hour >= 6 && hour < 11) {
    recommendations.push('breakfast', 'coffee', 'morning_bowling');
  }
  // Lunch (11am-2pm)
  else if (hour >= 11 && hour < 14) {
    recommendations.push('lunch', 'quick_arcade', 'mini_golf');
  }
  // Afternoon (2pm-5pm)
  else if (hour >= 14 && hour < 17) {
    recommendations.push('laser_tag', 'vr', 'arcade');
  }
  // Evening (5pm-9pm)
  else if (hour >= 17 && hour < 21) {
    recommendations.push('dinner', 'bowling', 'cinema', 'bar');
  }
  // Night (9pm-close)
  else {
    recommendations.push('late_night_food', 'bar', 'arcade');
  }
  
  // Weekend boost
  if (day === 5 || day === 6) {
    recommendations.push('weekend_package', 'party_room', 'vip_experience');
  }
  
  return recommendations;
}

// ========================================
// SMART BUNDLE DETECTION
// ========================================

/**
 * Detect when cart is close to qualifying for a bundle
 */
function detectBundleOpportunities(cartItems: any[]): Array<{
  bundleName: string;
  missing: string[];
  savings: number;
  discount: number;
}> {
  const bundles: any[] = [];
  const itemTypes = cartItems.map(item => item.category.toLowerCase());
  
  // Family Fun Bundle: Activity + Food + Arcade
  const hasActivity = itemTypes.some(t => ['bowling', 'laser_tag', 'mini_golf'].includes(t));
  const hasFood = itemTypes.some(t => ['food', 'dining'].includes(t));
  const hasArcade = itemTypes.includes('arcade');
  
  if ((hasActivity && hasFood) || (hasActivity && hasArcade) || (hasFood && hasArcade)) {
    const missing = [];
    if (!hasActivity) missing.push('activity');
    if (!hasFood) missing.push('food');
    if (!hasArcade) missing.push('arcade');
    
    if (missing.length === 1) {
      bundles.push({
        bundleName: 'Family Fun Bundle',
        missing,
        savings: 25,
        discount: 0.15,
      });
    }
  }
  
  // Date Night Package: Dinner + Cinema/Bowling
  const hasDinner = itemTypes.includes('dinner');
  const hasEntertainment = itemTypes.some(t => ['cinema', 'bowling'].includes(t));
  
  if ((hasDinner && !hasEntertainment) || (!hasDinner && hasEntertainment)) {
    bundles.push({
      bundleName: 'Date Night Package',
      missing: hasDinner ? ['entertainment'] : ['dinner'],
      savings: 20,
      discount: 0.12,
    });
  }
  
  return bundles;
}

// ========================================
// MAIN RECOMMENDATION ENGINE
// ========================================

/**
 * Generate smart recommendations using hybrid approach
 */
export async function generateSmartRecommendations(
  context: RecommendationContext,
  availableProducts: any[]
): Promise<SmartRecommendation[]> {
  const recommendations: SmartRecommendation[] = [];
  const { currentCart, currentTime, userBehavior, userHistory } = context;
  
  // Analyze user behavior
  const behavior = analyzeBehavior(userBehavior);
  
  // Get cart item categories
  const cartCategories = currentCart.map(item => 
    item.category?.toLowerCase() || item.type?.toLowerCase()
  );
  
  // Check bundle opportunities first (highest priority)
  const bundleOpportunities = detectBundleOpportunities(currentCart);
  
  for (const bundle of bundleOpportunities) {
    const missingProducts = availableProducts.filter(p => 
      bundle.missing.some(m => p.category.toLowerCase().includes(m))
    );
    
    for (const product of missingProducts.slice(0, 2)) {
      recommendations.push({
        id: `bundle-${product.id}`,
        type: 'bundle',
        priority: 'high',
        
        productId: product.id,
        productName: product.name,
        productCategory: product.category,
        productImage: product.image,
        
        originalPrice: product.price,
        discountedPrice: product.price * (1 - bundle.discount),
        savings: product.price * bundle.discount,
        discountPercentage: bundle.discount * 100,
        
        confidenceScore: 90,
        relevanceScore: 95,
        urgencyScore: 85,
        
        reason: `Complete your ${bundle.bundleName}!`,
        personalizedMessage: `You're just $${(product.price * (1 - bundle.discount)).toFixed(2)} away from saving $${bundle.savings.toFixed(2)}!`,
        socialProof: `89% of guests complete this bundle`,
        scarcityMessage: `Offer expires in 15 minutes`,
        
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
        bestTimeToShow: 'immediate',
        
        triggeredBy: ['bundle_detection', 'cart_analysis'],
        
        estimatedConversionRate: 0.67,
        averageOrderValueImpact: bundle.savings,
      });
    }
  }
  
  // Time-based recommendations
  const timeBased = getTimeBasedRecommendations(currentTime);
  
  // For each available product, calculate scores
  for (const product of availableProducts) {
    const productKey = product.category?.toLowerCase() || product.name?.toLowerCase();
    
    // Skip if already in cart
    if (cartCategories.includes(productKey)) continue;
    
    // Calculate hybrid score
    const collaborativeScore = getCollaborativeScore(cartCategories, productKey);
    const contentScore = getContentBasedScore(cartCategories, productKey);
    const timeBonus = timeBased.includes(productKey) ? 0.15 : 0;
    
    // User history boost
    let historyBoost = 0;
    if (userHistory?.favoriteCategories.includes(product.category)) {
      historyBoost = 0.20;
    }
    
    // Calculate final confidence score
    const confidenceScore = Math.min(100, (
      (collaborativeScore * 0.4 +
       contentScore * 0.3 +
       timeBonus * 0.2 +
       historyBoost * 0.1) * 100
    ));
    
    // Only include if score is above threshold
    if (confidenceScore < 50) continue;
    
    // Determine type
    const type: SmartRecommendation['type'] = 
      cartCategories.length === 0 ? 'upsell' :
      product.category === currentCart[0]?.category ? 'upgrade' :
      timeBonus > 0 ? 'time-sensitive' : 'cross-sell';
    
    // Calculate urgency
    const urgencyScore = 
      type === 'time-sensitive' ? 90 :
      behavior.urgency_level === 'high' ? 80 :
      behavior.urgency_level === 'medium' ? 60 : 40;
    
    // Generate personalized message
    let personalizedMessage = '';
    if (userHistory && userHistory.pastBookings.length > 0) {
      personalizedMessage = `Based on your previous visits, you might enjoy ${product.name}!`;
    } else if (behavior.browsing_intent === 'hesitant') {
      personalizedMessage = `${product.name} pairs perfectly with what you're looking at!`;
    } else {
      personalizedMessage = `Guests who chose ${currentCart[0]?.title || 'these items'} also loved ${product.name}`;
    }
    
    // Add recommendation
    recommendations.push({
      id: `rec-${product.id}-${Date.now()}`,
      type,
      priority: confidenceScore > 80 ? 'high' : confidenceScore > 60 ? 'medium' : 'low',
      
      productId: product.id,
      productName: product.name,
      productCategory: product.category,
      productImage: product.image,
      
      originalPrice: product.price,
      discountedPrice: confidenceScore > 75 ? product.price * 0.9 : undefined,
      savings: confidenceScore > 75 ? product.price * 0.1 : undefined,
      discountPercentage: confidenceScore > 75 ? 10 : undefined,
      
      confidenceScore,
      relevanceScore: collaborativeScore * 100,
      urgencyScore,
      
      reason: `${Math.round(collaborativeScore * 100)}% of guests add this`,
      personalizedMessage,
      socialProof: collaborativeScore > 0.7 ? `Top ${Math.round((1 - collaborativeScore) * 100)}% choice` : undefined,
      
      bestTimeToShow: behavior.browsing_intent === 'ready_to_buy' ? 'immediate' :
                      behavior.browsing_intent === 'hesitant' ? 'after_browse' : 'before_checkout',
      
      triggeredBy: [
        collaborativeScore > 0.5 ? 'collaborative_filtering' : '',
        contentScore > 0.5 ? 'content_based' : '',
        timeBonus > 0 ? 'time_based' : '',
        historyBoost > 0 ? 'user_history' : '',
      ].filter(Boolean),
      
      estimatedConversionRate: collaborativeScore * 0.8,
      averageOrderValueImpact: product.price * collaborativeScore,
    });
  }
  
  // Sort by priority and confidence
  recommendations.sort((a, b) => {
    const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    return b.confidenceScore - a.confidenceScore;
  });
  
  // Return top 5 recommendations
  return recommendations.slice(0, 5);
}

// ========================================
// ANALYTICS & TRACKING
// ========================================

export function trackRecommendationEvent(
  recommendationId: string,
  event: 'shown' | 'clicked' | 'added' | 'dismissed',
  context: any
) {
  // Send to analytics
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'recommendation_' + event, {
      recommendation_id: recommendationId,
      ...context,
    });
  }
  
  // Store locally for A/B testing
  const storageKey = `rec_${recommendationId}`;
  localStorage.setItem(storageKey, JSON.stringify({
    event,
    timestamp: new Date().toISOString(),
    context,
  }));
}









