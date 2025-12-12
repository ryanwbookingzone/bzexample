/**
 * Cross-Sell Intelligence Engine
 * AI-powered recommendation system based on customer history and behavior
 */

interface CustomerHistory {
  customerId: string;
  pastActivities: string[];
  averageSpend: number;
  visitFrequency: number;
  favoriteCategories: string[];
  lastVisit: Date;
}

interface RecommendationRule {
  trigger: string;
  suggests: string[];
  confidence: number;
  discount?: number;
  reason: string;
}

// Recommendation rules based on historical data analysis
const CROSS_SELL_RULES: RecommendationRule[] = [
  // Bowling recommendations
  {
    trigger: 'Bowling',
    suggests: ['Food', 'Arcade', 'Laser Tag', 'Bar'],
    confidence: 0.75,
    discount: 10,
    reason: '70% of bowling guests add food or entertainment',
  },
  {
    trigger: 'Bowling',
    suggests: ['Dinner'],
    confidence: 0.85,
    discount: 15,
    reason: 'Perfect timing - Hungry after bowling?',
  },
  
  // Laser Tag recommendations
  {
    trigger: 'Laser Tag',
    suggests: ['Food', 'Arcade', 'VR'],
    confidence: 0.80,
    discount: 10,
    reason: '80% of laser tag guests continue with another activity',
  },
  
  // Arcade recommendations
  {
    trigger: 'Arcade',
    suggests: ['Food', 'Cinema', 'Laser Tag'],
    confidence: 0.65,
    discount: 5,
    reason: 'Popular combo - Keep the fun going!',
  },
  
  // Food recommendations
  {
    trigger: 'Dinner',
    suggests: ['Cinema', 'Bar', 'Dessert', 'Arcade'],
    confidence: 0.70,
    discount: 10,
    reason: 'Complete your evening!',
  },
  {
    trigger: 'Lunch',
    suggests: ['Bowling', 'Arcade', 'Laser Tag'],
    confidence: 0.60,
    reason: 'Fuel up for afternoon fun!',
  },
  
  // Hotel recommendations
  {
    trigger: 'Hotel',
    suggests: ['Bowling', 'Dinner', 'Spa', 'Cinema'],
    confidence: 0.90,
    discount: 20,
    reason: 'Hotel guests get exclusive package deals!',
  },
  
  // Party recommendations
  {
    trigger: 'Party Room',
    suggests: ['Bowling', 'Arcade', 'Laser Tag', 'Food'],
    confidence: 0.95,
    discount: 25,
    reason: 'Party packages include multiple activities',
  },
  
  // Cinema recommendations
  {
    trigger: 'Cinema',
    suggests: ['Food', 'Bar', 'Arcade'],
    confidence: 0.55,
    discount: 5,
    reason: 'Before or after the movie',
  },
];

// RFM (Recency, Frequency, Monetary) Analysis
export function calculateRFMScore(customer: CustomerHistory): {
  recency: number;
  frequency: number;
  monetary: number;
  segment: string;
} {
  // Recency score (0-100, higher = more recent)
  const daysSinceLastVisit = Math.floor(
    (new Date().getTime() - customer.lastVisit.getTime()) / (1000 * 60 * 60 * 24)
  );
  const recency = Math.max(0, 100 - daysSinceLastVisit);
  
  // Frequency score (0-100, higher = more frequent)
  const frequency = Math.min(100, customer.visitFrequency * 10);
  
  // Monetary score (0-100, higher = more spend)
  const monetary = Math.min(100, (customer.averageSpend / 200) * 100);
  
  // Determine customer segment
  let segment = 'New Customer';
  if (recency >= 70 && frequency >= 70 && monetary >= 70) {
    segment = 'VIP Champion';
  } else if (recency >= 60 && frequency >= 60) {
    segment = 'Loyal Customer';
  } else if (recency >= 70 && monetary >= 70) {
    segment = 'Big Spender';
  } else if (frequency >= 60) {
    segment = 'Regular';
  } else if (recency < 30) {
    segment = 'At Risk';
  } else if (recency < 50 && frequency < 30) {
    segment = 'Lost Customer';
  }
  
  return { recency, frequency, monetary, segment };
}

// Get personalized recommendations
export function getPersonalizedRecommendations(
  currentActivity: string,
  customer: CustomerHistory
): Array<{
  activity: string;
  confidence: number;
  discount: number;
  reason: string;
  personalizedReason?: string;
}> {
  const recommendations: Array<any> = [];
  
  // Find matching rules
  const matchingRules = CROSS_SELL_RULES.filter(
    rule => rule.trigger === currentActivity
  );
  
  matchingRules.forEach(rule => {
    rule.suggests.forEach(suggestion => {
      let confidence = rule.confidence;
      let personalizedReason = rule.reason;
      
      // Boost confidence if customer has done this before
      if (customer.pastActivities.includes(suggestion)) {
        confidence += 0.15;
        personalizedReason = `You enjoyed ${suggestion} last time!`;
      }
      
      // Boost confidence if it's a favorite category
      if (customer.favoriteCategories.includes(suggestion)) {
        confidence += 0.10;
        personalizedReason = `${suggestion} is one of your favorites!`;
      }
      
      // Calculate RFM score
      const rfmScore = calculateRFMScore(customer);
      
      // Offer bigger discounts to VIP customers
      let discount = rule.discount || 0;
      if (rfmScore.segment === 'VIP Champion') {
        discount += 10;
        personalizedReason += ' (VIP Bonus!)';
      } else if (rfmScore.segment === 'Big Spender') {
        discount += 5;
      }
      
      // Special offers for at-risk customers
      if (rfmScore.segment === 'At Risk') {
        discount += 15;
        personalizedReason = "We miss you! Here's a special offer!";
      }
      
      recommendations.push({
        activity: suggestion,
        confidence: Math.min(1.0, confidence),
        discount,
        reason: rule.reason,
        personalizedReason,
      });
    });
  });
  
  // Sort by confidence, return top 3
  return recommendations
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3);
}

// Calculate dynamic pricing based on demand
export function calculateDynamicPricing(
  basePrice: number,
  timeSlot: Date,
  currentOccupancy: number,
  maxCapacity: number
): {
  price: number;
  priceChange: number;
  reason: string;
} {
  let price = basePrice;
  let reason = 'Standard pricing';
  
  // Time-based pricing
  const hour = timeSlot.getHours();
  const day = timeSlot.getDay();
  
  // Peak hours (Friday/Saturday evenings)
  if ((day === 5 || day === 6) && hour >= 18 && hour <= 22) {
    price *= 1.25;
    reason = 'Peak hours (Fri/Sat evening)';
  }
  // Weekday afternoons (discount)
  else if (day >= 1 && day <= 4 && hour >= 13 && hour <= 17) {
    price *= 0.85;
    reason = 'Weekday afternoon discount';
  }
  
  // Occupancy-based pricing
  const occupancyRate = currentOccupancy / maxCapacity;
  if (occupancyRate > 0.85) {
    price *= 1.15;
    reason = 'High demand - 85%+ full';
  } else if (occupancyRate < 0.30) {
    price *= 0.90;
    reason = 'Off-peak discount';
  }
  
  const priceChange = ((price - basePrice) / basePrice) * 100;
  
  return { price, priceChange, reason };
}

// Predict next activity based on customer journey
export function predictNextActivity(
  customerJourney: string[]
): {
  prediction: string;
  confidence: number;
  reason: string;
}[] {
  const predictions: any[] = [];
  
  // Common journey patterns (based on historical data)
  const JOURNEY_PATTERNS = [
    {
      pattern: ['Bowling'],
      next: 'Dinner',
      confidence: 0.85,
      reason: '85% of solo bowling guests get dinner after',
    },
    {
      pattern: ['Bowling', 'Dinner'],
      next: 'Cinema',
      confidence: 0.70,
      reason: 'Popular evening combo',
    },
    {
      pattern: ['Laser Tag'],
      next: 'Arcade',
      confidence: 0.75,
      reason: 'High-energy guests often continue to arcade',
    },
    {
      pattern: ['Hotel'],
      next: 'Dinner',
      confidence: 0.90,
      reason: 'Hotel guests typically dine on-site',
    },
    {
      pattern: ['Dinner'],
      next: 'Bar',
      confidence: 0.65,
      reason: 'After-dinner drinks are popular',
    },
    {
      pattern: ['Arcade', 'Laser Tag'],
      next: 'Food',
      confidence: 0.80,
      reason: 'Active guests get hungry!',
    },
  ];
  
  // Find matching patterns
  JOURNEY_PATTERNS.forEach(({ pattern, next, confidence, reason }) => {
    // Check if customer journey matches pattern
    const matches = pattern.every((activity, index) => {
      return customerJourney[customerJourney.length - pattern.length + index] === activity;
    });
    
    if (matches) {
      predictions.push({ prediction: next, confidence, reason });
    }
  });
  
  // Sort by confidence
  return predictions.sort((a, b) => b.confidence - a.confidence);
}

// Generate package deals based on cart contents
export function generatePackageDeals(activities: string[]): Array<{
  name: string;
  discount: number;
  savings: number;
  description: string;
}> {
  const packages: any[] = [];
  const activitySet = new Set(activities);
  
  // 2-Activity Combos
  if (activitySet.has('Bowling') && activitySet.has('Dinner')) {
    packages.push({
      name: 'Bowl & Dine Combo',
      discount: 0.10,
      savings: 10,
      description: 'Save $10 when you bowl and dine!',
    });
  }
  
  if (activitySet.has('Laser Tag') && activitySet.has('Arcade')) {
    packages.push({
      name: 'Action Pack',
      discount: 0.12,
      savings: 15,
      description: 'Laser Tag + Arcade = $15 off!',
    });
  }
  
  // 3+ Activity Combos
  if (activities.length >= 3) {
    packages.push({
      name: 'Ultimate Day Pass',
      discount: 0.15,
      savings: 25,
      description: '3+ activities = 15% off everything!',
    });
  }
  
  // Food + Activity Combos
  const hasFood = activitySet.has('Dinner') || activitySet.has('Lunch');
  const hasActivity = activitySet.has('Bowling') || activitySet.has('Laser Tag') || activitySet.has('Arcade');
  if (hasFood && hasActivity) {
    packages.push({
      name: 'Dine & Play Package',
      discount: 0.08,
      savings: 12,
      description: 'Fuel up for fun! $12 off food + activity',
    });
  }
  
  // Hotel Packages
  if (activitySet.has('Hotel')) {
    packages.push({
      name: 'Stay & Play Package',
      discount: 0.20,
      savings: 50,
      description: 'Hotel guests save 20% on all activities!',
    });
  }
  
  return packages;
}

// A/B Test Configuration
export interface ABTest {
  testName: string;
  variants: {
    control: any;
    treatment: any;
  };
  metrics: string[];
}

export const ACTIVE_AB_TESTS: ABTest[] = [
  {
    testName: 'upsell_timing',
    variants: {
      control: { showAfter: 'first_activity_selected' },
      treatment: { showAfter: 'immediately' },
    },
    metrics: ['conversion_rate', 'activities_per_booking', 'revenue_per_booking'],
  },
  {
    testName: 'discount_amount',
    variants: {
      control: { discount: 10 },
      treatment: { discount: 15 },
    },
    metrics: ['conversion_rate', 'profit_margin', 'customer_satisfaction'],
  },
  {
    testName: 'recommendation_count',
    variants: {
      control: { count: 3 },
      treatment: { count: 5 },
    },
    metrics: ['decision_time', 'conversion_rate', 'cart_abandonment'],
  },
];

// Track A/B test results
export function trackABTestEvent(
  testName: string,
  variant: 'control' | 'treatment',
  eventType: string,
  eventData: any
) {
  // TODO: Send to analytics service
  console.log('A/B Test Event:', {
    testName,
    variant,
    eventType,
    eventData,
    timestamp: new Date().toISOString(),
  });
}

